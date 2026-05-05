"use client";

import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import Image from "next/image";
import BoutiqueFooter from "@/components/boutique/Footer/BoutiqueFooter";
import HeroSection from "@/components/boutique/HeroSection/HeroSection";
import ProductCard from "@/components/boutique/ProductCard/ProductCard";
import { getWhatsAppUrl } from "@/utils/whatsapp";
import { BoutiqueWhatsAppIcon, BoutiqueArrowRightIcon } from "@/assets/icons/svgIcon";
import CommonButton from "@/components/common/ui/commonButton/CommonButton";
import ServicesSection from "@/components/ServicesSection";
import "./HomePage.scss";
import Header from "@/components/boutique/Header/Header";
import { usePublicProducts } from "@/hooks/usePublicProducts";
import { useSyncExternalStore } from "react";
import { loadingStore } from "@/lib/loading/loadingStore";

const HomePage: React.FC = () => {
  const featuredProducts = usePublicProducts().slice(0, 6);
  const isLoading = useSyncExternalStore(
    loadingStore.subscribe,
    loadingStore.getSnapshot,
    () => false,
  );

  return (
    <div className="boutique_page">
      <Header />


      <HeroSection />


      <section className="section_collections py-section" id="collections">
        <Container>
          <div className="section_header text-center">
            <span className="section_label">Our Collections</span>
            <h2 className="section_title">Elegant Designs for Every Occasion</h2>
            <p className="section_sub">
              Explore stitched suits, kurtis, designer wear, and graceful festive outfits finished with boutique-level detail.
            </p>
          </div>

          <Row className="g-4 g-xl-5">
            {featuredProducts.length > 0 ? (
              featuredProducts.map((product) => (
                <Col key={product.id} xs={12} sm={6} lg={4}>
                  <ProductCard product={product} />
                </Col>
              ))
            ) : (
              <Col xs={12}>
                <div className="collections_empty text-center">
                  <span className="empty_icon">✦</span>
                  <p>{isLoading ? "Loading designs..." : "No designs available yet."}</p>
                </div>
              </Col>
            )}
          </Row>

          <div className="section_footer_cta">
            <CommonButton role="link" to="/collections" className="boutique_outline_btn">
              Browse Full Collection
              <BoutiqueArrowRightIcon width={16} height={16} />
            </CommonButton>
          </div>
        </Container>
      </section>

      <ServicesSection />


      <section className="section_about py-section">
        <Container>
          <Row className="align-items-start g-4 g-lg-6">
            <Col xs={12} lg={5}>
              <div className="about_image_wrap">
                <Image
                  src="/images/punjabi_2.jpg"
                  alt="Sara Royal Boutique custom stitched suit"
                  width={700}
                  height={700}
                  className="about_image"
                />
                <div className="about_image_badge">
                  <span className="badge_number">8+</span>
                  <span className="badge_text">Years of Craft</span>
                </div>
              </div>
            </Col>
            <Col xs={12} lg={7}>
              <div className="about_content">
                <span className="section_label">Our Story</span>
                <h2 className="section_title">
                  Where Tradition Meets Modern Style
                </h2>
                <p className="about_desc">
                  Sara Royal Boutique is dedicated to refined ladies dress
                  stitching, from everyday suits and kurtis to designer outfits
                  for special occasions. Every piece is shaped with careful
                  measurements, neat finishing, and a graceful boutique look.
                </p>
                <p className="about_desc">
                  Share your fabric, inspiration, and fitting preferences with
                  us. We turn them into comfortable, confident, and elegant
                  outfits made especially for you.
                </p>
                <div className="about_stats">
                  <div className="about_stat">
                    <span className="stat_number">500+</span>
                    <span className="stat_label">Happy Clients</span>
                  </div>
                  <div className="about_stat">
                    <span className="stat_number">100%</span>
                    <span className="stat_label">Custom Fitting</span>
                  </div>
                  <div className="about_stat">
                    <span className="stat_number">48h</span>
                    <span className="stat_label">Quality Promise</span>
                  </div>
                </div>
                <div className="home_udyam_badge">
                  <span className="home_udyam_icon">🏛️</span>
                  <div className="home_udyam_text">
                    <span className="home_udyam_label">Govt. Registered MSME</span>
                    <span className="home_udyam_reg">UDYAM-PB-20-0120288</span>
                  </div>
                </div>
                <div>
                  <CommonButton role="link" to="/about" className="boutique_gold_btn">
                    Read Our Story
                  </CommonButton>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="section_classes_promo">
        <Container>
          <div className="classes_promo_inner">
            <div className="classes_promo_text">
              <span className="classes_promo_eyebrow">✦ New at Sara Royal</span>
              <h2 className="classes_promo_title">
                Sewing <em>Classes</em>
              </h2>
              <div className="classes_promo_tags">
                <span>LEARN</span>
                <span className="sep">|</span>
                <span>STITCH</span>
                <span className="sep">|</span>
                <span>GROW</span>
              </div>
              <ul className="classes_promo_list">
                <li>✦ Stitching — Basic to Advanced</li>
                <li>✦ Measurement &amp; Fitting</li>
                <li>✦ Designing &amp; Finishing</li>
                <li>✦ Certificate Provided</li>
              </ul>
              <div className="classes_promo_fee">
                <span className="fee_text">Only</span>
                <span className="fee_amount">₹1,500/-</span>
                <span className="fee_text">per person</span>
              </div>
              <div>
                <CommonButton role="link" to="/classes" className="boutique_gold_btn classes_promo_btn">
                  Join Our Classes →
                </CommonButton>
              </div>
            </div>
            <div className="classes_promo_badge_wrap">
              <div className="classes_promo_badge">
                <span className="badge_line1">LEARN TODAY</span>
                <span className="badge_line2">CREATE TOMORROW</span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="section_hiring">
        <Container>
          <div className="hiring_inner">
            <div className="hiring_top_bar">
              <span className="hiring_top_badge">WE ARE HIRING!</span>
              <span className="hiring_top_sub">Female Staff Required</span>
            </div>
            <div className="hiring_body">
              <h2 className="hiring_title">Open Positions</h2>
              <div className="hiring_roles">
                <div className="hiring_role">🧵 Stitching (Ladies Suits)</div>
                <div className="hiring_role">👩‍💼 Customer Handling</div>
                <div className="hiring_role">📏 Measurement Taking</div>
                <div className="hiring_role">✂️ Finishing &amp; Fitting</div>
              </div>
              <div className="hiring_footer">
                <div className="hiring_info">
                  <span>📍 #270, Mata Gujri Avenue, Kharar, Punjab</span>
                  <a href="tel:+919779379004" className="hiring_phone">📞 +91 97793-79004</a>
                </div>
                <CommonButton
                  role="link"
                  to="https://wa.me/919779379004?text=Hello%2C%20I%20am%20interested%20in%20the%20job%20opening%20at%20Sara%20Royal%20Boutique."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="boutique_gold_btn"
                  svgIcon={<BoutiqueWhatsAppIcon width={17} height={17} />}
                >
                  Apply on WhatsApp
                </CommonButton>
              </div>
            </div>
          </div>
        </Container>
      </section>


      <section className="section_cta_banner">
        <Container>
          <div className="cta_banner_inner">
            <div className="cta_banner_text">
              <h3 className="cta_banner_title">Ready to Stitch Your Next Outfit?</h3>
              <p className="cta_banner_sub">
                Chat with us directly on WhatsApp. Share your design, fabric,
                service type, and measurements. We will guide you from idea to
                final fitting.
              </p>
            </div>
            <CommonButton
              role="link"
              to={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="boutique_gold_btn"
              svgIcon={<BoutiqueWhatsAppIcon width={18} height={18} />}
            >
              Start Ordering Now
            </CommonButton>
          </div>
        </Container>
      </section>

      <BoutiqueFooter />
    </div>
  );
};

export default HomePage;
