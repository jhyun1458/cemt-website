require 'nokogiri'
require 'uri'
require 'pathname'

root = File.expand_path(ARGV.fetch(0, '_site'))
base = ARGV.fetch(1, '').sub(%r{/$}, '')
errors = []
files = Dir[File.join(root, '**', '*.html')]
raise 'No HTML output found' if files.empty?
files.each do |file|
  doc = Nokogiri::HTML(File.read(file))
  errors << "Missing title: #{file}" if doc.at_css('title')&.text.to_s.strip.empty?
  errors << "Missing H1: #{file}" unless doc.at_css('h1')
  doc.css('[href], [src]').each do |node|
    attr = node['href'] || node['src']
    next if attr.to_s.empty? || attr.start_with?('#', '//') || attr.match?(%r{\A[a-z][a-z0-9+.-]*:}i)
    path = URI::DEFAULT_PARSER.unescape(attr.split(/[?#]/).first.to_s)
    if path.start_with?('/')
      unless base.empty? || path == base || path.start_with?(base + '/')
        errors << "Missing baseurl: #{attr} in #{file}"
        next
      end
      path = path.delete_prefix(base)
      target = File.join(root, path.delete_prefix('/'))
    else
      target = File.expand_path(path, File.dirname(file))
    end
    target = File.join(target, 'index.html') if File.directory?(target)
    errors << "Broken local link: #{attr} in #{file}" unless File.file?(target)
  end
end
unless errors.empty?
  warn errors.join("\n")
  exit 1
end
puts "PASS: #{files.length} HTML pages, internal links, images and baseurl."
