// Pick up output.publicPath from webpack.config.js. Maps to the proxy setting when using the micro-frontend capability

/* global __webpack_public_path__:writable */
export const BASE_URL =
  typeof __webpack_public_path__ !== "undefined"
    ? __webpack_public_path__
    : "/";
export const LS_LANG_KEY = "NG_TRANSLATE_LANG_KEY";
export const CONFIG_TRANSLATIONS_BASE = "/bahmni_config/openmrs/i18n/ipd/";
export const BUNDLED_TRANSLATIONS_BASE = "i18n";

const hostUrl = localStorage.getItem("host")
  ? "https://" + localStorage.getItem("host")
  : "";
const RESTWS_V1 = hostUrl + "/openmrs/ws/rest/v1";
const FHIR2_R4 = hostUrl + "/openmrs/ws/fhir2/R4";
const BAHMNI_CORE = RESTWS_V1 + "/bahmnicore";
export const ADDRESS_HEIRARCHY =
  hostUrl +
  "/openmrs/module/addresshierarchy/ajax/getOrderedAddressHierarchyLevels.form";
export const homePageUrl = "/bahmni/home/#/dashboard";

export const MEDICATIONS_BASE_URL = RESTWS_V1 + "/ipd/schedule/type/medication";
export const EDIT_MEDICATIONS_BASE_URL =
  RESTWS_V1 + "/ipd/schedule/type/medication/edit";
export const ADMINISTERED_MEDICATIONS_BASE_URL =
  RESTWS_V1 + "/ipd/scheduledMedicationAdministrations";
export const EMERGENCY_MEDICATIONS_BASE_URL =
  RESTWS_V1 + "/ipd/adhocMedicationAdministrations";
export const MEDICATION_ADMINISTRATION_URL =
  RESTWS_V1 + "/ipd/medicationAdministration";
export const BOOKMARK_PATIENT_BASE_URL =
  RESTWS_V1 + "/ipd/careteam/participants";
export const PATIENT_URL = RESTWS_V1 + "/patient";
export const PATIENT_IMAGE_URL = RESTWS_V1 + "/patientImage?";

export const DIAGNOSIS_SEARCH_URL = BAHMNI_CORE + "/diagnosis/search";
export const ALL_DRUG_ORDERS_URL = (visitUuid) =>
  RESTWS_V1 + `/ipdVisit/${visitUuid}/medication?includes=emergencyMedications`;
// FHIR2 pages search results (fhir2.paging.default = 10, fhir2.paging.maximum = 100).
// Request the maximum page size explicitly; AllMedicationsContext follows link[relation=next]
// for visits that still exceed one page.
export const FHIR_SEARCH_PAGE_SIZE = 100;
export const FHIR_MEDICATION_REQUEST_URL = (visitUuid) =>
  FHIR2_R4 +
  `/MedicationRequest?visit=${visitUuid}&_count=${FHIR_SEARCH_PAGE_SIZE}`;
export const FHIR_MEDICATION_ADMIN_EMERGENCY_URL = (visitUuid) =>
  FHIR2_R4 +
  `/MedicationAdministration?visit=${visitUuid}&category=emergency&_count=${FHIR_SEARCH_PAGE_SIZE}`;
export const FHIR_MEDICATION_REQUEST_DATE_STOPPED_EXTENSION_URL =
  "http://fhir.bahmni.org/ext/medicationRequest/dateStopped";
export const FHIR_R4_BASE_URL = FHIR2_R4;
export const FHIR_MEDICATION_ADMINISTRATION_URL =
  FHIR2_R4 + "/MedicationAdministration";
export const FHIR_MEDICATION_ADMINISTRATION_BY_ID_URL = (uuid) =>
  `${FHIR_MEDICATION_ADMINISTRATION_URL}/${uuid}`;
export const FHIR_MA_SLOT_EXTENSION_URL =
  "http://fhir.openmrs.org/ext/ipd/medication-administration/slot";
export const FHIR_NOTE_AMENDMENT_REASON_EXTENSION_URL =
  "http://fhir.openmrs.org/ext/ipd/note/amendment-reason";
export const FHIR_JSON_PATCH_CONTENT_TYPE = "application/json-patch+json";
export const ALLERGIES_BASE_URL = FHIR2_R4 + "/AllergyIntolerance";
export const PATIENT_VITALS_URL = BAHMNI_CORE + "/diseaseSummaryData";
export const CLINICAL_CONFIG_URL =
  hostUrl + "/bahmni_config/openmrs/apps/clinical/app.json";
export const DASHBORAD_CONFIG_URL =
  hostUrl + "/bahmni_config/openmrs/apps/ipdDashboard/app.json";
export const HOME_CONFIG_URL =
  hostUrl + "/bahmni_config/openmrs/apps/home/app.json";
export const PATIENT_PROFILE = RESTWS_V1 + "/patientprofile";
export const MEDICATION_CONFIG_URL =
  hostUrl + "/bahmni_config/openmrs/apps/clinical/medication.json";
export const DRUG_ORDERS_CONFIG_URL = BAHMNI_CORE + "/config/drugOrders";
export const GET_ALL_PROVIDERS_URL =
  RESTWS_V1 + "/provider?v=custom:(person,uuid,retired)";
export const SEARCH_DRUG_URL =
  RESTWS_V1 +
  "/drug?q={queryString}&s=ordered&v=custom:(uuid,strength,name,dosageForm)";
export const FETCH_ALL_FORM_DETAILS_URL =
  RESTWS_V1 + "/bahmniie/form/allForms?v=custom:(version,name,uuid)";
export const FETCH_FORM_DETAILS_URL =
  RESTWS_V1 + "/form/{formUuid}?v=custom:(resources:(value))";
export const FORM_BASE_URL = BAHMNI_CORE + "/patient/{patientUuid}/forms";
export const FETCH_ALL_OBSERVATIONS_IN_ENCOUNTER_URL =
  BAHMNI_CORE + "/bahmniencounter/{encounterUuid}?includeAll=false";
export const VISIT_SUMMARY_URL = BAHMNI_CORE + "/visit/summary";
export const CONFIG_BAHMNIENCOUNTER_URL =
  BAHMNI_CORE + "/config/bahmniencounter";
export const PATIENT_MOVEMENT_URL = BAHMNI_CORE + "/bahmniencounter";
export const DISCHARGE_PATIENT_MOVEMENT_URL = BAHMNI_CORE + "/discharge ";
export const BED_INFORMATION_URL = RESTWS_V1 + "/beds";

export const FSN_DISPOSITION_VALUE = "Disposition";
export const BY_FSN_VALUE = "byFullySpecifiedName";
export const FSN_ADT_NOTES_VALUE = "Adt Notes";
export const BAHMNI_VALUE = "bahmni";
export const CUSTOM_OUTPUT_VALUE =
  "custom:(uuid,name,answers:(uuid,name,mappings))";
export const SEARCH_CONCEPT_URL = RESTWS_V1 + "/concept";
// Module-scoped, allow-listed settings endpoint. Returns [{ property, value }].
export const APP_SETTINGS_URL = (module) =>
  RESTWS_V1 + `/bahmni/app/setting?module=${module}`;

export const medicationFrequency = {
  START_TIME_DURATION_FREQUENCY: "START_TIME_DURATION_FREQUENCY",
  FIXED_SCHEDULE_FREQUENCY: "FIXED_SCHEDULE_FREQUENCY",
};

export const serviceType = {
  AS_NEEDED_PLACEHOLDER: "AS_NEEDED_PLACEHOLDER",
  AS_NEEDED_MEDICATION_REQUEST: "AS_NEEDED_MEDICATION_REQUEST",
  MEDICATION_REQUEST: "MEDICATION_REQUEST",
};
export const BAHMNI_ENCOUNTER_URL = RESTWS_V1 + "/bahmnicore/bahmniencounter";
export const ENCOUNTER_TYPE_URL = RESTWS_V1 + "/encountertype/{encounterType}";
export const LIST_OF_WARDS_URL = RESTWS_V1 + "/admissionLocation";
export const WARD_SUMMARY_URL = RESTWS_V1 + "/ipd/wards/{wardId}/summary";
export const GET_PATIENT_LIST_URL = RESTWS_V1 + "/ipd/wards/{wardId}/patients";
export const GET_MY_PATIENT_LIST_URL =
  RESTWS_V1 + "/ipd/wards/{wardId}/myPatients";
export const CARE_VIEW_DASHBOARD_CONFIG_URL =
  hostUrl + "/bahmni_config/openmrs/apps/careViewDashboard/app.json";
export const GET_SEARCH_PATIENT_LIST_URL =
  RESTWS_V1 + "/ipd/wards/{wardId}/patients/search";
export const GET_SLOTS_FOR_PATIENTS_URL =
  RESTWS_V1 + "/ipd/schedule/type/medication/patientsMedicationSummary";
export const BAHMNI_CORE_OBSERVATIONS_BASE_URL = BAHMNI_CORE + "/observations?";
export const OBSERVATIONS_BATCH_URL = BAHMNI_CORE + "/observations/batch";
export const NON_MEDICATION_BASE_URL = RESTWS_V1 + "/tasks";

export const GET_TASKS_FOR_PATIENTS_URL = RESTWS_V1 + "/tasks";
export const FHIR_TASK_URL = FHIR2_R4 + "/Task";

export const defaultDateFormat = "DD MMM YYYY";
export const defaultDateTimeFormat = "DD MMM YYYY hh:mm a";
export const dateFormat = "DD/MM/YYYY";
export const displayShiftTimingsFormat = "DD MMM YYYY | HH:mm";
export const displayShiftTimings12HourFormat = "DD MMM YYYY | hh:mm A";
export const displayPeriodTimingsFormat = "DD MMM YYYY | HH:mm";
export const timeText24 = "24 hrs format";
export const timeText12 = "12 hrs format";
export const RESOLUTION_VALUE = 1055;

export const componentKeys = {
  ALLERGIES: "AL",
  VITALS: "VT",
  DIAGNOSIS: "DG",
  TREATMENTS: "TR",
  NURSING_TASKS: "NT",
  DRUG_CHART: "DC",
  INTAKE_OUTPUT: "IO",
  NUTRITION_ADVICE_FORM: "NAF",
  PATIENT_FEEDING_RECORD: "PFR",
  CARE_INSTRUCTIONS: "CI",
};

export const performerFunction = "Performer";
export const requesterFunction = "Witness";
export const verifierFunction = "Verifier";
export const asNeededPlaceholderConceptName = "AsNeededPlaceholder";
export const asNeededMedicationRequestConceptName = "AsNeededMedicationRequest";
export const timeFormatFor24Hr = "HH:mm";
export const timeFormatFor12Hr = "hh:mm A";
export const defaultDateTimeFormat24Hrs = "DD MMM YYYY HH:mm";
export const defaultDateTimeFormat12Hrs = "DD MMM YYYY hh:mm A";

export const IPD_WARD_SEARCH_PLACEHOLDER_TEXT =
  "Type a minimum of 3 characters to search patient by name, bed number or patient ID";

export const MOBILE_BREAKPOINT = 480;
export const TABLET_BREAKPOINT = 1024;

export const IPD_PAGE_TITLE = "IPD";
export const WARD_SUMMARY_HEADER = {
  TOTAL_PATIENTS: "TOTAL_PATIENTS",
  MY_PATIENTS: "MY_PATIENTS",
};

export const TASK_FILTER_HEADER = {
  ALL: "ALL",
  NEW: "NEW",
  PENDING: "PENDING",
};
export const nonMedicationTaskKey = "NON_MEDICATION_TASK";

export const ForbiddenErrorMessage = "User doesn't have required privilege(s)";

export const GenericErrorMessage = "Technical error";

export const errorCodes = {
  FORBIDDEN: 403,
};
export const DAEMON_USER = {
  name: "daemon",
  uuid: "A4F30A1B-5EB9-11DF-A648-37A07F9C90FB",
};

export const FORM_DRAFT_LIST_URL = RESTWS_V1 + "/bahmnicore/formdraft/list";
export const DRAFT_UPDATES_CHANNEL = "bahmni-draft-indicator-update";
export const USER_URL = RESTWS_V1 + "/user";
export const PROVIDER_URL = RESTWS_V1 + "/provider";
export const CLINICAL_OBSERVATION_URL = (patientUuid) =>
  `/bahmni/clinical/#/default/patient/${patientUuid}/dashboard/concept-set-group/All%20Observation%20Templates`;

export const PRIVILEGE_CONSTANTS = {
  ADT: "Assign Beds",
  EDIT_MEDICATION_TASKS: "Edit Medication Tasks",
  EDIT_ADHOC_MEDICATION_TASKS: "Edit adhoc medication tasks",
  ADD_TASKS: "Add Tasks",
  EDIT_TASKS: "Edit Tasks",
  EDIT_MEDICATION_ADMINISTRATION: "Edit Medication Administration",
  ADT_APPROVE_AMEND_NOTE: "app:adt:approveAmendNote",
  OBSERVATION_TAB: "app:clinical:observationTab",
};

export const DOSE_UNITS = ["ml", "mg", "mcg"];

export const LOADING_DOSE_SEQUENCE_OFFSET = 1;
export const NO_LOADING_DOSE_SEQUENCE_OFFSET = 0;
export const CONCEPT_SET_GROUP_NAME = "observations"; // Configurable group name for deeplinks
export const CLINICAL_FORM_URL = (
  patientUuid,
  formUuid,
  conceptSetGroupName = CONCEPT_SET_GROUP_NAME
) =>
  `/bahmni/clinical/index.html#/default/patient/${patientUuid}/dashboard/concept-set-group/${conceptSetGroupName}/form/${formUuid}`;

export const TASK_COLORS = {
  LINK_BLUE: "#0f62fe",
  STOP_RED: "#FF0000",
  RELEVANT_DARK: "#393939",
  NON_RELEVANT_GRAY: "#525252",
};

export const NURSING_ACTIVITY_SYSTEM = "nursing_activity_system";

export const sliderTypes = {
  AMENDMENT: "amendment",
  ACKNOWLEDGEMENT: "acknowledgement",
  HISTORY: "history",
};
