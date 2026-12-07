# Pages CMS stores /images/uploads/... in rich text. Prefix that path on project sites.
# Image fields in layouts already use Jekyll's relative_url filter.
Jekyll::Hooks.register [:pages, :documents], :post_render do |item|
  next unless item.output_ext == '.html'
  prefix = item.site.baseurl.to_s.sub(%r{/$}, '')
  next if prefix.empty?
  item.output = item.output.gsub(%r{(\b(?:src|href)=["'])/images/uploads/}) do
    "#{$1}#{prefix}/images/uploads/"
  end
end
