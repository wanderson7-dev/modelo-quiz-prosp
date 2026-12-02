import WhitepageAlmost from "@/components/whitepages/almost";

// Preview route for the /almost safe page. Blocked traffic on /almost gets this same component via AccessDenied.
export default function Page() {
  return <WhitepageAlmost />;
}
