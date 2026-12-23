import { render, screen } from "@testing-library/react";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import HeroSection from "@/components/HeroSection";
import FreelanceSection from "@/components/FreelanceSection";
import { blogContent } from "@/data/blogContent";

describe("recruiter portfolio", () => {
  // jsdom does not implement browser viewport observation used by Framer Motion.
  beforeAll(() => vi.stubGlobal("IntersectionObserver", class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }));
  afterAll(() => vi.unstubAllGlobals());
  it("uses the current employment dates and education", () => {
    render(<><AboutSection /><ExperienceSection /><SkillsSection /></>);
    expect(screen.getByText("Sep 2024 – Aug 2026")).toBeInTheDocument();
    expect(screen.queryByText("Nov 2024 – Present")).not.toBeInTheDocument();
    expect(screen.getByText(/Diploma in Computer Engineering, 2016/)).toBeInTheDocument();
    expect(screen.getByText("NestJS")).toBeInTheDocument();
    expect(screen.getByText("Elasticsearch")).toBeInTheDocument();
    expect(screen.getByText("GitHub Actions")).toBeInTheDocument();
  });

  it("links the real public products and does not link to generic app store pages", () => {
    render(<ProjectsSection />);
    expect(screen.getByRole("link", { name: "Visit Go4Task" })).toHaveAttribute("href", "https://go4task.com/");
    expect(screen.getByRole("link", { name: "Visit FynTools" })).toHaveAttribute("href", "https://fyntools.com/");
    expect(screen.getByText("Smartly Build")).toBeInTheDocument();
    expect(screen.getByText("UK Pride")).toBeInTheDocument();
    expect(screen.getByText("Black Girl Stylist")).toBeInTheDocument();
    expect(screen.getByText("Catch Me (If You Can)")).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(2);
    expect(screen.queryByText(/100K/)).not.toBeInTheDocument();
  });

  it("offers the updated resume and permanent backend roles", () => {
    render(<MemoryRouter><HeroSection /><FreelanceSection /></MemoryRouter>);
    for (const link of screen.getAllByRole("link", { name: /download resume/i })) {
      expect(link).toHaveAttribute("href", "/Vishal_Kashav_Resume.pdf");
      expect(link).toHaveAttribute("download");
    }
    expect(screen.getByText(/permanent, full-time Backend Software Engineer/)).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /fiverr/i })).not.toBeInTheDocument();
  });

  it("contains no unverified traffic numbers or Fiverr links in articles", () => {
    const articles = Object.values(blogContent).map(post => post.content).join("\n");
    expect(articles).not.toMatch(/100K\+|100,000\+|fiverr\.com|4\+ years/);
  });
});
