import type { StrapiApp } from "@strapi/strapi/admin";
import Favicon from "./extensions/favicon.ico";
import Logo from "./extensions/logo.png";

export default {
  config: {
    locales: ["vi"],
    auth: {
      logo: Logo,
    },
    head: {
      favicon: Favicon,
      title: "VietPlastic Admin",
    },
    menu: {
      logo: Logo,
    },
    // Customize translations
    translations: {
      en: {
        "Auth.form.welcome.title":
          "Chào mừng đến với Trang Quản trị của VietPlastic",
        "Auth.form.welcome.subtitle":
          "Đăng nhập vào tài khoản quản trị VietPlastic",
        "Auth.form.button.login": "Đăng nhập",
        "Auth.link.forgot-password": "Quên mật khẩu?",
        "app.components.LeftMenu.navbrand.title": "VietPlastic Dashboard",
      },
      vi: {
        "Auth.form.welcome.title":
          "Chào mừng đến với Trang Quản trị của VietPlastic",
        "Auth.form.welcome.subtitle":
          "Đăng nhập vào tài khoản quản trị VietPlastic",
        "Auth.form.button.login": "Đăng nhập",
        "Auth.link.forgot-password": "Quên mật khẩu?",
        "app.components.LeftMenu.navbrand.title": "VietPlastic Dashboard",
      },
    },
    // Customize theme colors
    theme: {
      light: {
        colors: {
          primary100: "#fef9c3",
          primary200: "#fef08a",
          primary500: "#F5CB0C",
          primary600: "#F5CB0C",
          primary700: "#ca8a04",
          buttonPrimary500: "#F5CB0C",
          buttonPrimary600: "#F5CB0C",
        },
      },
      dark: {
        colors: {
          primary100: "#fef9c3",
          primary200: "#fef08a",
          primary500: "#F5CB0C",
          primary600: "#F5CB0C",
          primary700: "#ca8a04",
          buttonPrimary500: "#F5CB0C",
          buttonPrimary600: "#F5CB0C",
        },
      },
    },
    // Disable tutorials and notifications
    tutorials: false,
    notifications: { release: false },
  },
  bootstrap(app: StrapiApp) {
    console.log("VietPlastic Admin Customization Loaded");

    const observer = new MutationObserver(() => {
      // Find all elements that might be the button (button, a, span)
      const elements = document.querySelectorAll("button, a, span");
      elements.forEach((el: any) => {
        if (el.innerText === "Set up preview") {
          // Hide the element
          el.style.display = "none";
          el.parentElement.style.display = "none";
        }
      });
    });

    // Start observing the document body for DOM changes
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  },
};
