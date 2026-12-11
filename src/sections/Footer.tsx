import { translator, localizedPath, type Locale } from "../i18n";
const socialIcons = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/people/Weblab/61580975506382/",
    icon: (
      <svg
        className="size-6 fill-white"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 640 640"
      >
        <path d="M160 96C124.7 96 96 124.7 96 160L96 480C96 515.3 124.7 544 160 544L258.2 544L258.2 398.2L205.4 398.2L205.4 320L258.2 320L258.2 286.3C258.2 199.2 297.6 158.8 383.2 158.8C399.4 158.8 427.4 162 438.9 165.2L438.9 236C432.9 235.4 422.4 235 409.3 235C367.3 235 351.1 250.9 351.1 292.2L351.1 320L434.7 320L420.3 398.2L351 398.2L351 544L480 544C515.3 544 544 515.3 544 480L544 160C544 124.7 515.3 96 480 96L160 96z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/weblab-co/",
    icon: (
      <svg
        className="size-6 fill-white"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 640 640"
      >
        <path d="M512 96L127.9 96C110.3 96 96 110.5 96 128.3L96 511.7C96 529.5 110.3 544 127.9 544L512 544C529.6 544 544 529.5 544 511.7L544 128.3C544 110.5 529.6 96 512 96zM231.4 480L165 480L165 266.2L231.5 266.2L231.5 480L231.4 480zM198.2 160C219.5 160 236.7 177.2 236.7 198.5C236.7 219.8 219.5 237 198.2 237C176.9 237 159.7 219.8 159.7 198.5C159.7 177.2 176.9 160 198.2 160zM480.3 480L413.9 480L413.9 376C413.9 351.2 413.4 319.3 379.4 319.3C344.8 319.3 339.5 346.3 339.5 374.2L339.5 480L273.1 480L273.1 266.2L336.8 266.2L336.8 295.4L337.7 295.4C346.6 278.6 368.3 260.9 400.6 260.9C467.8 260.9 480.3 305.2 480.3 362.8L480.3 480z" />
      </svg>
    ),
  },
];

export const Footer = ({ lang = "en" }: { lang?: Locale }) => {
  const t = translator(lang);
  return (
    <footer className="py-24 bg-black text-white">
      <div className="container mx-auto px-4">
        
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          {/* Logo + Navigation */}
          <div className="flex flex-col items-center">
            <img
              src="/assets/images/logo.svg"  // ✅ fixed image path
              alt="Weblab logo"
              className="h-10 mb-6"
            />

            <nav className="flex gap-6 text-sm text-zinc-400">
              <a href={localizedPath(lang, "/")}>{t("Home")}</a>
              <a href={localizedPath(lang, "/contact")}>{t("Contact")}</a>
            </nav>
          </div>

          {/* Social Icons */}
          <div className="mt-8 md:mt-0 w-full md:w-auto flex justify-center md:justify-end gap-4">
            {socialIcons.map((item, index) => (
              <a
                key={index}
                href={item.href}
                aria-label={item.name}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-12 bg-zinc-800 rounded-full items-center justify-center hover:bg-zinc-700 transition"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-6 text-sm text-zinc-400 text-center">
          <div className="h-px bg-zinc-700 w-1/2 mx-auto md:w-full md:mx-0 mb-6"></div>

          <p>&copy; {new Date().getFullYear()} Weblab. {t("All rights reserved.")}</p>
        </div>

      </div>
    </footer>
  );
};
