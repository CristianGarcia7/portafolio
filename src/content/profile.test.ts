import { describe, expect, it } from "vitest";
import {
  awards,
  certifications,
  contactEmail,
  contactLinks,
  experience,
  heroStats,
  navLinks,
  projects,
  terminalLog,
} from "./profile";

describe("profile content invariants", () => {
  it("keeps certifications faithful to the CV (no invented issuers)", () => {
    expect(certifications).toEqual([
      {
        title: "Nest: Desarrollo backend escalable con Node",
        issuer: "Udemy · Fernando Herrera",
        year: "2026",
      },
      { title: "Programación con JavaScript", issuer: "Meta", year: "2025" },
      { title: "JavaScript Interactivo", year: "2024" },
      { title: "SQL Interactivo", year: "2024" },
    ]);
  });

  it("keeps exactly two certifications without an issuer", () => {
    // Two certifications in the CV genuinely have no issuer — confirm the
    // fixture still reflects that (guards against silently inventing one).
    const withoutIssuer = certifications.filter((c) => !c.issuer);
    expect(withoutIssuer).toHaveLength(2);
  });

  it("lists the SENASOFT 2025 national second place as an award", () => {
    expect(awards).toEqual([
      {
        title:
          "Segundo puesto nacional en desarrollo de software — SENASOFT 2025",
        issuer: "SENA",
        year: "2025",
      },
    ]);
  });

  it("only shows the approved hero stats", () => {
    expect(heroStats.map((s) => `${s.value} ${s.label}`)).toEqual([
      "~300 usuarios en producción",
      "160+ pruebas en el chatbot RAG",
      "3 apps con login único (SSO)",
      "22 servidores parcheados sin caídas",
    ]);
  });

  it("never states the outdated RAG test count or cipher", () => {
    const serialized = JSON.stringify({ experience, projects, terminalLog });
    expect(serialized).not.toMatch(/\b47 tests\b/);
    expect(serialized).not.toMatch(/AES-256-CBC/);
  });

  it("lists the internal platforms with honest status badges", () => {
    const sso = projects.find((p) => p.name === "Central SSO (OpenID Connect)");
    expect(sso?.status).toBe("private");
    expect(sso?.badgeLabel).toBe("Privado · En stage");

    const perfectStore = projects.find((p) => p.name === "Perfect Store");
    expect(perfectStore?.status).toBe("private");
    expect(perfectStore?.badgeLabel).toBe("Privado · En stage");

    const aws = projects.find((p) => p.name === "Operación de infraestructura AWS");
    expect(aws?.status).toBe("private");
  });

  it("links CompatiPC to its public repo", () => {
    const compatipc = projects.find((p) => p.name === "CompatiPC");
    expect(compatipc?.status).toBe("public");
    expect(compatipc?.href).toBe("https://github.com/CristianGarcia7/backend-compaticpc");
  });

  it("uses a single, valid contact email for the mailto link", () => {
    expect(contactEmail).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    const mail = contactLinks.find((link) => link.icon === "mail");
    expect(mail?.href).toBe(`mailto:${contactEmail}`);
  });

  it("points GitHub links at the real account", () => {
    const github = contactLinks.find((link) => link.icon === "github");
    expect(github?.href).toBe("https://github.com/CristianGarcia7");
  });

  it("points LinkedIn at the owner-provided profile", () => {
    const linkedin = contactLinks.find((link) => link.icon === "linkedin");
    expect(linkedin?.href).toBe(
      "https://www.linkedin.com/in/cristian-garcia-developer/"
    );
  });

  it("never publishes the reference contact's phone number", () => {
    const serialized = JSON.stringify({ contactLinks, projects });
    expect(serialized).not.toMatch(/310\s?764\s?5964/);
    expect(serialized).not.toMatch(/320\s?242\s?1115/);
  });

  it("links public projects to their repo and hides private repos", () => {
    for (const project of projects) {
      if (project.status === "public") {
        expect(project.href).toMatch(
          /^https:\/\/github\.com\/CristianGarcia7\/[\w.-]+$/,
        );
      } else if (project.status === "private") {
        expect(project.href).toBeUndefined();
      }
    }
  });

  it("adds the Darnel and Tracker Focus live projects with an https href and never the staging domain", () => {
    const liveProjects = projects.filter((p) => p.status === "live");
    expect(liveProjects).toHaveLength(2);

    const darnel = projects.find((p) => p.name === "Darnel — sitio corporativo");
    expect(darnel?.status).toBe("live");
    expect(darnel?.href).toBe("https://www.darnelgroup.com");

    const trackerFocus = projects.find((p) => p.name === "Tracker Focus");
    expect(trackerFocus?.status).toBe("live");
    expect(trackerFocus?.href).toBe("https://focus-ocx.online");

    for (const project of projects) {
      if (project.status === "live") {
        expect(project.href).toMatch(/^https:\/\//);
      }
    }

    const serialized = JSON.stringify({ contactLinks, projects });
    expect(serialized).not.toMatch(/quadi\.io/);
  });

  it("lists featured projects before the rest", () => {
    const firstNonFeatured = projects.findIndex((p) => !p.featured);
    const lastFeatured = projects.findLastIndex((p) => p.featured);
    expect(lastFeatured).toBeLessThan(firstNonFeatured);
  });

  it("leads with the live client projects, as the owner requested", () => {
    expect(projects.slice(0, 2).map((p) => p.name)).toEqual([
      "Darnel — sitio corporativo",
      "Tracker Focus",
    ]);
  });

  it("uses unique in-page anchors for navigation", () => {
    const hrefs = navLinks.map((link) => link.href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
    for (const href of hrefs) expect(href).toMatch(/^#[a-z-]+$/);
  });
});
