import FooterComponent from "../../components/FooterComponent";
import Providers from "@/components/Providers";


export default function SiteLayout({ children }) {
  return (
    <>
     <Providers>
      <div className="flex min-h-screen flex-col">
        {/* <NavbarComponent /> */}
        <main className="flex-1">{children}</main>
        <FooterComponent />
      </div>
    </Providers>
    </>
  );
}
