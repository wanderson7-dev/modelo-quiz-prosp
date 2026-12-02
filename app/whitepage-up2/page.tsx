import WhitepageUp2 from "@/components/whitepages/up2";

// Preview route for the /up2 safe page. Blocked traffic on /up2 gets this same component via AccessDenied.
export default function Page() {
  return <WhitepageUp2 />;
}
