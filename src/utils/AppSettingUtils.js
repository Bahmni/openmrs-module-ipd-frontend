import axios from "axios";
import { APP_SETTINGS_URL } from "../constants";

/**
 * Parse a setting value that is stored as a JSON string (for example
 * `ipd.shiftDetails`) so callers keep receiving an object, matching the
 * previous behaviour of the deprecated SQL global-property endpoint.
 */
const parseIfJson = (value) => {
  if (typeof value !== "string") {
    return value;
  }
  const trimmed = value.trim();
  if (!trimmed.startsWith("{") && !trimmed.startsWith("[")) {
    return value;
  }
  try {
    return JSON.parse(trimmed);
  } catch (e) {
    return value;
  }
};

/**
 * Read a curated global property from the module-scoped settings API
 * (GET /bahmni/app/setting?module=<module>) instead of the deprecated
 * /bahmnicore/sql/globalproperty endpoint.
 *
 * The endpoint returns an array of {property, value} entries and only serves
 * properties that the owning module has declared.
 *
 * @param {string} property the global property name
 * @param {string} module the Bahmni module that owns the property (e.g. 'ipd', 'core')
 * @returns the property value, JSON-parsed when it looks like JSON
 */
export const getAppSetting = async (property, module) => {
  const response = await axios.get(APP_SETTINGS_URL(module), {
    withCredentials: true,
  });
  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  const settings = response.data;
  const setting = Array.isArray(settings)
    ? settings.find((entry) => entry && entry.property === property)
    : undefined;
  return parseIfJson(setting ? setting.value : undefined);
};
