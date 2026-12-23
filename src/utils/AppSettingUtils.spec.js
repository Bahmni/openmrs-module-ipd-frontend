import axios from "axios";
import MockAdapter from "axios-mock-adapter";
import { getAppSetting } from "./AppSettingUtils";

const mock = new MockAdapter(axios);

const settingsUrl = (module) =>
  `/openmrs/ws/rest/v1/bahmni/app/setting?module=${module}`;

describe("getAppSetting", () => {
  afterEach(() => {
    mock.reset();
  });

  it("returns the value for the requested property from the module settings", async () => {
    mock.onGet(settingsUrl("core")).reply(200, [
      { property: "other.property", value: "ignored" },
      { property: "allergy.concept.noKnownAllergyUuid", value: "abc-123" },
    ]);

    await expect(
      getAppSetting("allergy.concept.noKnownAllergyUuid", "core")
    ).resolves.toBe("abc-123");
  });

  it("parses JSON string values so callers receive an object", async () => {
    const shiftDetails =
      '{"1": {"shiftStartTime":"08:00","shiftEndTime":"19:00"},"2": {"shiftStartTime":"19:00","shiftEndTime":"08:00"}}';
    mock
      .onGet(settingsUrl("ipd"))
      .reply(200, [{ property: "ipd.shiftDetails", value: shiftDetails }]);

    const result = await getAppSetting("ipd.shiftDetails", "ipd");

    expect(result).toEqual({
      1: { shiftStartTime: "08:00", shiftEndTime: "19:00" },
      2: { shiftStartTime: "19:00", shiftEndTime: "08:00" },
    });
  });

  it("returns undefined when the property is not served for the module", async () => {
    mock.onGet(settingsUrl("ipd")).reply(200, []);

    await expect(
      getAppSetting("ipd.shiftDetails", "ipd")
    ).resolves.toBeUndefined();
  });

  it("throws when the request fails", async () => {
    mock.onGet(settingsUrl("ipd")).reply(401);

    await expect(getAppSetting("ipd.shiftDetails", "ipd")).rejects.toThrow();
  });
});
