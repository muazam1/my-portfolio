
import emailImg from "../../assets/email.png";
import mobileImg from "../../assets/mobile.png";
import { profile } from "../../assets";
// Custom Imports
import AppWrap from "../../wrapper/AppWrap";
import MotionWrap from "../../wrapper/MotionWrap";
import ToastAlert from "../ToastAlert/ToastAlert";
// CSS
import "./Footer.scss";
import { MoonLoader } from "react-spinners";
import { useTranslation } from "react-i18next";
import { useState, useEffect } from "react";
import { db } from "../../firebase";
import { doc, onSnapshot, collection, addDoc } from "firebase/firestore";

interface ISSkillForm {
  name: string;
  email: string;
  message: string;
}

const Footer = () => {
  const [toast, setToast] = useState({
    message: "",
    appearence: false,
    type: "",
  });
  const [formData, setFormData] = useState<ISSkillForm>({
    name: "",
    email: "",
    message: "",
  });
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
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
    name: profileData?.name || staticData?.profileName,
    gmail: profileData?.gmail || staticData?.gmail,
    cellNumber: profileData?.whatsApp || staticData?.cellNumber, // Reusing WhatsApp as cell number
    profileImage: profileData?.profileImage || profile
  };

  const { name, email, message } = formData;

  const handleChangeInput = (e: any) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setLoading(true);

    try {
      await addDoc(collection(db, "messages"), {
        name,
        email,
        message,
        createdAt: new Date(),
        status: "unread"
      });

      setLoading(false);
      setIsFormSubmitted(true);
      setToast({
        message: "Your message is delivered! I will get back to you soon.",
        appearence: true,
        type: "success",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error saving message: ", error);
      setLoading(false);
      setToast({
        message: "Failed to deliver message. Please try again.",
        appearence: true,
        type: "error",
      });
    }
  };

  const closeToast = () => {
    setToast({ message: "", appearence: false, type: "" });
  };

  return (
    <div className="footer-section">
      <h2 className="head-text">
        Let's build something <span>together</span>
      </h2>

      {/* Profile image in contact section */}
      <div className="contact-profile-wrapper">
        <div className="contact-profile-img-ring">
          <img
            src={displayData.profileImage}
            alt={displayData.name}
            className="contact-profile-img"
          />
        </div>
        <div className="contact-profile-info">
          <h3>{displayData.name}</h3>
          <p>Available for freelance &amp; collaboration</p>
        </div>
      </div>

      <div className="app__footer-cards">
        <div className="app__footer-card glass">
          <img src={emailImg} alt="email" />
          <a href={`mailto:${displayData.gmail}`} className="p-text">
            {displayData.gmail}
          </a>
        </div>
        <div className="app__footer-card glass">
          <img src={mobileImg} alt="mobile" />
          <a href={`tel:${displayData.cellNumber}`} className="p-text">
            {displayData.cellNumber}
          </a>
        </div>
      </div>

      {!isFormSubmitted ? (
        <form className="app__footer-form app__flex glass" onSubmit={handleSubmit}>
          <div className="app__flex">
            <input
              className="p-text"
              type="text"
              placeholder="Your Name"
              name="name"
              value={name}
              onChange={handleChangeInput}
              required
            />
          </div>
          <div className="app__flex">
            <input
              className="p-text"
              type="email"
              placeholder="Your Email"
              name="email"
              value={email}
              onChange={handleChangeInput}
              required
            />
          </div>
          <div>
            <textarea
              className="p-text"
              placeholder="Your Message"
              value={message}
              name="message"
              onChange={handleChangeInput}
              required
            />
          </div>
          <button type="submit" className="primary-btn">
            {loading ? <MoonLoader size={18} color="#fff" /> : "Send Message"}
          </button>
        </form>
      ) : (
        <div className="glass thanks-message">
          <h3 className="head-text">Thank you for getting in touch!</h3>
        </div>
      )}

      {toast.appearence && (
        <ToastAlert
          appearence={toast.appearence}
          type={toast.type}
          message={toast.message}
          closeToast={closeToast}
        />
      )}
    </div>
  );
};

export default AppWrap(
  MotionWrap(Footer, "app__footer"),
  "contact",
  "app__primarybg"
);
