"use client";

import React, { useCallback, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { LightboxModal, type LightboxItem } from "@/components/LightboxModal";
import { VideoModal } from "@/components/VideoModal";
import { HeroSection } from "@/sections/HeroSection";
import { SkillsBarSection } from "@/sections/SkillsBarSection";
import { FeaturedWorkSection } from "@/sections/FeaturedWorkSection";
import { PhotographySection } from "@/sections/PhotographySection";
import { VideographySection } from "@/sections/VideographySection";
import { VideoEditingSection } from "@/sections/VideoEditingSection";
import {
  GraphicDesignSection,
  type DesignFilter,
} from "@/sections/GraphicDesignSection";
import { AboutSection } from "@/sections/AboutSection";
import { ServicesSection } from "@/sections/ServicesSection";
import { ExperienceSection } from "@/sections/ExperienceSection";
import { ContactSection } from "@/sections/ContactSection";
import { Footer } from "@/sections/Footer";
import type { CreativeSkill } from "@/data/site";
import {
  videosCatalog,
  type FeaturedProject,
  type VideoItem,
} from "@/data/portfolio";

export function PortfolioApp() {
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [designFilter, setDesignFilter] = useState<DesignFilter>("All");
  const [enquirySubject, setEnquirySubject] = useState<string>("");

  const openLightbox = useCallback((items: LightboxItem[], startIndex: number) => {
    setLightboxItems(items);
    setLightboxIndex(startIndex);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const openVideo = useCallback((video: VideoItem) => {
    setActiveVideo(video);
  }, []);

  const closeVideo = useCallback(() => {
    setActiveVideo(null);
  }, []);

  const handleOpenFeaturedProject = useCallback(
    (project: FeaturedProject) => {
      if (project.kind === "video" && project.videoId) {
        const found = videosCatalog.find((v) => v.id === project.videoId);
        if (found) {
          openVideo(found);
          return;
        }
      }
      if (project.galleryImages && project.galleryImages.length > 0) {
        const items: LightboxItem[] = project.galleryImages.map((img) => ({
          src: img.src,
          title: img.title,
          subtitle: project.title,
          description: img.caption,
          width: img.width,
          height: img.height,
          pdf: img.pdf,
        }));
        openLightbox(items, 0);
      }
    },
    [openLightbox, openVideo]
  );

  const handleSelectSkill = useCallback((skill: CreativeSkill) => {
    if (skill.designFilter) {
      setDesignFilter(skill.designFilter);
    }
    const targetId = skill.href.replace("#", "");
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleEnquire = useCallback((subject: string) => {
    setEnquirySubject(subject);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-bg text-primary">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <SkillsBarSection onSelectSkill={handleSelectSkill} />
        <FeaturedWorkSection onOpenProject={handleOpenFeaturedProject} />
        <PhotographySection onOpenLightbox={openLightbox} />
        <VideographySection onOpenVideo={openVideo} />
        <VideoEditingSection onOpenVideo={openVideo} />
        <GraphicDesignSection
          activeFilter={designFilter}
          onFilterChange={setDesignFilter}
          onOpenLightbox={openLightbox}
        />
        <AboutSection />
        <ServicesSection onEnquire={handleEnquire} />
        <ExperienceSection />
        <ContactSection selectedEnquiry={enquirySubject} />
      </main>

      <Footer />

      <LightboxModal
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onNavigate={setLightboxIndex}
      />

      <VideoModal video={activeVideo} onClose={closeVideo} />
    </div>
  );
}
