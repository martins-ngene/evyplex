// Forge serves each preview from its own iframe resource.
export function Image({ src, alt, className, loading }) {
  return <img src={src.replace(/^\//, "./")} alt={alt} className={className} loading={loading} />;
}
export function Link({href, ...props}) {
  return <a href={"#" + href} {...props} />;
}
export default Link;
export function useRouter() {
  return { push(path) { location.hash = path; } };
}
