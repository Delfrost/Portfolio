import { describe, expect, it } from "vitest";
import { MENU_ITEMS, cameraPose, nextMenuIndex, screenFromHash, screenFromPath, screenHref } from "../../lib/game-menu";

describe("game menu navigation", () => {
  it("resolves supported deep links and safely falls back for unknown fragments", () => {
    for (const item of MENU_ITEMS) expect(screenFromHash(`#${item.id}`)).toBe(item.id);
    expect(screenFromHash("")).toBe("title");
    expect(screenFromHash("#not-a-screen")).toBe("title");
    expect(screenFromHash("#game-content")).toBe("title");
  });
  it("wraps keyboard navigation at both menu boundaries", () => {
    expect(nextMenuIndex(0, -1)).toBe(MENU_ITEMS.length - 1);
    expect(nextMenuIndex(MENU_ITEMS.length - 1, 1)).toBe(0);
    expect(nextMenuIndex(2, 1)).toBe(3);
  });
  it("maps every destination to a distinct route and preserves the home route", () => {
    expect(screenHref("title")).toBe("/");
    for (const item of MENU_ITEMS) expect(screenFromPath(screenHref(item.id))).toBe(item.id);
    expect(screenFromPath("/unknown")).toBe("title");
  });
  it("centers the artwork's PC screen through cover cropping at desktop and mobile sizes", () => {
    for (const [width, height] of [[1440, 900], [390, 844], [1920, 1080]]) {
      const pose = cameraPose("projects", width, height);
      const cover = Math.max(width / 1672, height / 941);
      const pointX = (width - 1672 * cover) * .65 + 1672 * cover * .703;
      const pointY = (height - 941 * cover) * .5 + 941 * cover * .425;
      expect(width / 2 + (pointX - width / 2) * pose.scale + pose.x).toBeCloseTo(width / 2);
      expect(height / 2 + (pointY - height / 2) * pose.scale + pose.y).toBeCloseTo(height / 2);
      expect(cameraPose("title", width, height)).toEqual({ x: 0, y: 0, scale: 1 });
    }
  });
  it("keeps the camera inside the artwork for focal points close to the room edges", () => {
    for (const [width, height] of [[360, 800], [844, 390], [1440, 900]]) {
      for (const item of MENU_ITEMS) {
        const pose = cameraPose(item.id, width, height);
        expect(Math.abs(pose.x)).toBeLessThanOrEqual(width * (pose.scale - 1) / 2);
        expect(Math.abs(pose.y)).toBeLessThanOrEqual(height * (pose.scale - 1) / 2);
      }
    }
  });
});
