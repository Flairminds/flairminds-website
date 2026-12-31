import React from 'react'
import footerStyles from './Footer.module.css'
import shortLogo from '../../assets/flairminds-short-logo.png'
import { FaLinkedin, FaYoutube, FaInstagram, FaEnvelope } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";

const Footer = () => {
    const addresses = [
        {
            area: "India (HQ)",
            address: "The Office Club, Alluring Sky, near Vimal Darshan Society, Vidhate Colony, New D.P. Road, Aundh, Pune - 411007",
            addressLink: "https://g.co/kgs/CUxozJv",
        },
        {
            area: "Global Presence",
            address: "Paris | Singapore | New Jersey",
            addressLink: "#",
        }
    ]

    return (
        <footer className={footerStyles.footer}>
            <div className={footerStyles.footerContainer}>

                <div className={footerStyles.footerGrid}>
                    {/* Brand Section */}
                    <div className={footerStyles.brandSection}>
                        <div className={footerStyles.logoWrapper}>
                            <img src={shortLogo} alt="FlairMinds logo" className={footerStyles.footerLogo} />
                            <span className={footerStyles.brandName}>FlairMinds</span>
                        </div>
                        <p className={footerStyles.brandTagline}>
                            Your Trusted Global Partner for Innovation, Efficiency, and Resiliency in Tech Solutions.
                        </p>
                        <div className={footerStyles.socialLinks}>
                            <a href="https://www.linkedin.com/company/flairmindssoftware/" target='_blank' aria-label="LinkedIn">
                                <FaLinkedin />
                            </a>
                            <a href="https://www.youtube.com/@flairmindssoftware" target='_blank' aria-label="YouTube">
                                <FaYoutube />
                            </a>
                            <a href="https://www.instagram.com/flairmindstech?igsi=MWpnOTljZXltemtkNQ==" target='_blank' aria-label="Instagram">
                                <FaInstagram />
                            </a>
                        </div>
                    </div>

                    {/* Contact Section */}
                    <div className={footerStyles.contactSection}>
                        <h3 className={footerStyles.sectionHeading}>Contact Us</h3>
                        <div className={footerStyles.contactInfo}>
                            <a href="mailto:sales@flairminds.com" className={footerStyles.contactEmail}>
                                <FaEnvelope className={footerStyles.emailIcon} />
                                sales@flairminds.com
                            </a>
                            <p className={footerStyles.contactText}>
                                Reach out for partnerships, solutions, or career opportunities.
                            </p>
                        </div>
                    </div>

                    {/* Locations Section */}
                    <div className={footerStyles.locationSection}>
                        <h3 className={footerStyles.sectionHeading}>Locations</h3>
                        <div className={footerStyles.locationList}>
                            {addresses.map((address, index) => (
                                <div key={index} className={footerStyles.locationItem}>
                                    <h4 className={footerStyles.locationArea}>
                                        <FaLocationDot className={footerStyles.locIcon} /> {address.area}
                                    </h4>
                                    <p className={footerStyles.locationAddress}>{address.address}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className={footerStyles.footerBottom}>
                    <p className={footerStyles.copyright}>
                        © {new Date().getFullYear()} <span className={footerStyles.brandHighlight}>FlairMinds</span>. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer