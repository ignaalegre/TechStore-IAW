
import ModeToggle from "@/components/navBar/ModeToggle";
import { DropDownCategories } from "@/components/navBar/DropDownCategories";
import SearchButton from "@/components/navBar/SearchButton";
import { SessionRelatedDesktop } from "./sessionRelated/SessionRelatedDesktop";

async function DesktopNavbar() {
  return (
    <div className="hidden md:flex items-center space-x-4">
      <SearchButton />
      <DropDownCategories />
      <SessionRelatedDesktop />
      <ModeToggle />
    </div>
  );
}
export default DesktopNavbar;
