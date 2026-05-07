// React Icons
import { FaLinkedinIn } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { BsWhatsapp } from "react-icons/bs";
// MUI
import { Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { db } from "../firebase";
import { doc, onSnapshot } from "firebase/firestore";

interface SocialIconProps {
  href: string;
  backgroundColor: string;
  borderColor: string;
  icon: React.ReactNode;
  title: string;
}

const SocialIcon = ({
  href,
  backgroundColor,
  borderColor,
  icon,
  title,
}: SocialIconProps) => (
  <a
    href={href || "#"}
    target={href?.startsWith("mailto:") ? "_self" : "_blank"}
    rel="noopener noreferrer"
    title={title}
    style={{
      cursor: "pointer",
      display: "flex",
      textDecoration: "none"
    }}
  >
    <Box
      sx={{
        "&:hover": {
          backgroundColor,
          borderColor,
          color: "#fff",
          svg: {
            color: "#fff",
          },
        },
      }}
    >
      {icon}
    </Box>
  </a>
);

const SocialMedia = () => {
  const { t }: any = useTranslation();
  const staticData = t("translation")?.firstSection;
  const [profileData, setProfileData] = useState<any>(null);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, "profile", "main"), (docSnap) => {
      if (docSnap.exists()) {
        setProfileData(docSnap.data());
      }
    });
    return () => unsub();
  }, []);

  const displayData = {
    linkedin: profileData?.linkedin || staticData?.linkedin,
    gmail: profileData?.gmail || staticData?.gmail,
    whatsApp: profileData?.whatsApp || staticData?.whatsApp,
  };

  return (
    <div className="app__social">
      <SocialIcon
        href={displayData.linkedin}
        backgroundColor="#0077b5"
        borderColor="#0077b5"
        icon={<FaLinkedinIn style={{ margin: "0" }} />}
        title="LinkedIn"
      />
      <SocialIcon
        href={`mailto:${displayData.gmail}`}
        backgroundColor="#c61610"
        borderColor="#c61610"
        icon={<HiOutlineMail style={{ margin: "0" }} />}
        title="Email"
      />
      <SocialIcon
        href={`https://wa.me/${displayData.whatsApp}`}
        backgroundColor="#128c7e"
        borderColor="#128c7e"
        icon={<BsWhatsapp style={{ margin: "0" }} />}
        title="WhatsApp"
      />
    </div>
  );
};

export default SocialMedia;
