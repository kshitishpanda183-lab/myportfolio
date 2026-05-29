import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      nav: {
        languageButton: "JP",
        mangaButton: "Manga",
        switchLanguage: "Switch to Japanese"
      },
      hero: {
        label: "The code is the most powerful thing",
        title: "Portfolio",
        name: "Kshitish Kumar Panda",
        role: "Full-Stack Developer & UI Architect",
        cards: {
          frontend: "Frontend",
          backend: "Backend",
          devops: "DevOps"
        },
        cta: "View My Works"
      },
      about: {
        title: "About",
        intro:
          "I build expressive, responsive web experiences with React, Tailwind CSS, Node.js, and clean API architecture. This portfolio is designed to feel bold and memorable while still making projects, skills, and contact details easy to scan.",
        detail:
          "My focus is the space where strong frontend craft meets practical backend systems: polished interfaces, reliable APIs, and deployment flows that make the whole product feel complete.",
        highlights: ["React UI", "Node APIs", "Tailwind Systems"]
      },
      sections: {
        skills: "Skills",
        works: "Works",
        contact: "Contact"
      },
      contact: {
        eyebrow: "Ready for a quest?",
        title: "Let us build something sharp.",
        description:
          "Send a message about a role, freelance project, collaboration, or feedback on this portfolio.",
        fields: {
          name: "Name",
          email: "Email",
          subject: "Subject",
          message: "Message"
        },
        send: "Send Message",
        sending: "Sending...",
        success: "Message sent successfully.",
        error: "Could not send message yet. Check the API."
      }
    }
  },
  ja: {
    translation: {
      nav: {
        languageButton: "EN",
        mangaButton: "マンガ",
        switchLanguage: "英語に切り替え"
      },
      hero: {
        label: "コードは最強の力",
        title: "ポートフォリオ",
        name: "クシティッシュ クマール パンダ",
        role: "フルスタック開発者 & UIアーキテクト",
        cards: {
          frontend: "フロントエンド",
          backend: "バックエンド",
          devops: "DevOps"
        },
        cta: "作品を見る"
      },
      about: {
        title: "自己紹介",
        intro:
          "React、Tailwind CSS、Node.js、そして整理されたAPI設計で、表現力のあるレスポンシブなWeb体験を作ります。",
        detail:
          "得意分野は、丁寧なフロントエンド設計と実用的なバックエンドをつなげ、完成度の高いプロダクトにすることです。",
        highlights: ["React UI", "Node API", "Tailwind 設計"]
      },
      sections: {
        skills: "スキル",
        works: "作品",
        contact: "連絡"
      },
      contact: {
        eyebrow: "一緒に作りますか？",
        title: "印象に残るものを作りましょう。",
        description:
          "仕事、フリーランス案件、コラボレーション、またはポートフォリオへの感想を送ってください。",
        fields: {
          name: "名前",
          email: "メール",
          subject: "件名",
          message: "メッセージ"
        },
        send: "送信",
        sending: "送信中...",
        success: "メッセージを送信しました。",
        error: "まだ送信できません。APIを確認してください。"
      }
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;
