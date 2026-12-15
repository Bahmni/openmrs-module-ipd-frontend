import axios from "axios";
import { ALLERGIES_BASE_URL } from "../../../../constants";
import { getAppSetting } from "../../../../utils/AppSettingUtils";

export const fetchAllergiesData = async (patientUuid) => {
  const FETCH_ALLERGIES_URL = `${ALLERGIES_BASE_URL}?patient=${patientUuid}&_summary=data`;
  try {
    return await axios.get(FETCH_ALLERGIES_URL);
  } catch (error) {
    return error;
  }
};

export const getNoKnownAllergyUuid = async () => {
  try {
    return await getAppSetting("allergy.concept.noKnownAllergyUuid", "core");
  } catch (error) {
    console.error("Error fetching no known allergy uuid:", error);
    throw error;
  }
};
