export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-jpn-keidanren" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.keidanrenindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411JpnKe" as const;
export const ONTOLOGY_DISPLAY_NAME = "Keidanren Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking Keidanren (Japan Business Federation) self-regulatory rules, charter revisions, and member compliance obligations under ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/keidanren-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryNorm": "entityId",
  "CharterRevision": "entityId",
  "MemberOrganization": "entityId",
  "ComplianceObligation": "entityId",
  "AuditLedgerEntry": "entityId",
  "GovernanceBody": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-norm-revision": {
    "objectType": "CharterRevision",
    "primaryKey": "entityId"
  },
  "flag-compliance-breach": {
    "objectType": "MemberOrganization",
    "primaryKey": "entityId"
  },
  "record-audit-result": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "approve-governance-resolution": {
    "objectType": "GovernanceBody",
    "primaryKey": "entityId"
  },
  "deactivate-member-membership": {
    "objectType": "MemberOrganization",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
