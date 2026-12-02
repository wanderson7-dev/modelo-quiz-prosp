import WhitepageUp1 from "@/components/whitepages/up1";

// Preview route for the /up1 safe page. Blocked traffic on /up1 gets this same component via AccessDenied.
export default function Page() {
  return <WhitepageUp1 />;
}
