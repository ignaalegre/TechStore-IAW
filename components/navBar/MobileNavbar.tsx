import ModeToggle from "./ModeToggle";
import { getCategories } from "@/app/actions/categories/getCategories";
import { MobileNavbarClient } from "./MobileNavbarClient";

async function MobileNavbar() {
  const response = await getCategories();

  if ("error" in response) {
    return <div className="p-8">Error: {response.error}</div>;
  }

  const categories = response.data;

  return (
    <div className="flex md:hidden items-center space-x-2 ">
      <ModeToggle />

      <MobileNavbarClient categories={categories} />
    </div>
  );
}

export default MobileNavbar;
