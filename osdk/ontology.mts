import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6499 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDealPipeline = defineObject({
  apiName: "DealPipeline",
  displayName: "Deal Pipeline",
  pluralDisplayName: "Deal Pipelines",
  description: "A prospective investment opportunity tracked through sourcing, screening, and due-diligence stages.",
  primaryKeyPropertyApiName: "dealId",
  titlePropertyApiName: "dealId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dealId: str(),
    dealName: str(),
    targetCompany: str(),
    stage: str(),
    estimatedValuation: dbl(),
    instrumentType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLimitedPartner = defineObject({
  apiName: "LimitedPartner",
  displayName: "Limited Partner",
  pluralDisplayName: "Limited Partners",
  description: "An institutional or accredited investor who commits capital to the fund and receives distributions.",
  primaryKeyPropertyApiName: "lpId",
  titlePropertyApiName: "lpId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lpId: str(),
    lpName: str(),
    commitmentAmount: dbl(),
    drawnAmount: dbl(),
    accreditedStatus: bool(),
    settlementMethod: str(),
    joinedAt: ts(),
    capitalCallId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTermSheet = defineObject({
  apiName: "TermSheet",
  displayName: "Term Sheet",
  pluralDisplayName: "Term Sheets",
  description: "A versioned term-sheet document governing deal terms, subject to negotiation and e-signature execution.",
  primaryKeyPropertyApiName: "termSheetId",
  titlePropertyApiName: "termSheetId",
  implementsInterfaces: interfaceMapping,
  properties: {
    termSheetId: str(),
    version: int(),
    status: str(),
    governanceValuation: dbl(),
    liquidationPreference: dbl(),
    antiDilutionProvision: str(),
    executedAt: ts(),
    dealId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCapitalCall = defineObject({
  apiName: "CapitalCall",
  displayName: "Capital Call",
  pluralDisplayName: "Capital Calls",
  description: "A drawdown notice requesting committed capital from limited partners for a specific deployment.",
  primaryKeyPropertyApiName: "capitalCallId",
  titlePropertyApiName: "capitalCallId",
  implementsInterfaces: interfaceMapping,
  properties: {
    capitalCallId: str(),
    callAmount: dbl(),
    callDate: ts(),
    dueDate: ts(),
    purpose: str(),
    fullyCollected: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPortfolioCompany = defineObject({
  apiName: "PortfolioCompany",
  displayName: "Portfolio Company",
  pluralDisplayName: "Portfolio Companys",
  description: "An invested company in the fund's portfolio, tracked with KPIs and performance metrics.",
  primaryKeyPropertyApiName: "portfolioCompanyId",
  titlePropertyApiName: "portfolioCompanyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    portfolioCompanyId: str(),
    companyName: str(),
    investedCapital: dbl(),
    ownershipPercent: dbl(),
    currentValuation: dbl(),
    kpiRevenue: dbl(),
    kpiBurnRate: dbl(),
    termSheetId: str(),
    dealId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClawbackEvent = defineObject({
  apiName: "ClawbackEvent",
  displayName: "GP Clawback Event",
  pluralDisplayName: "GP Clawback Events",
  description: "A reconciliation event tracking GP clawback obligations and repayment status after fund distributions.",
  primaryKeyPropertyApiName: "clawbackEventId",
  titlePropertyApiName: "clawbackEventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    clawbackEventId: str(),
    clawbackAmount: dbl(),
    triggerDate: ts(),
    repaymentStatus: str(),
    repaidAmount: dbl(),
    onChainSettlement: bool(),
    portfolioCompanyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDealHasTermSheet = defineLink({
  apiName: "dealHasTermSheet",
  one: {
    object: objDealPipeline,
    metadata: {
      apiName: "termSheets",
      displayName: "termSheets",
      pluralDisplayName: "termSheets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTermSheet,
    metadata: {
      apiName: "deal",
      displayName: "deal",
      pluralDisplayName: "deal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dealId",
});

export const linkTermSheetExecutedAs = defineLink({
  apiName: "termSheetExecutedAs",
  one: {
    object: objTermSheet,
    metadata: {
      apiName: "portfolioCompanies",
      displayName: "portfolioCompanies",
      pluralDisplayName: "portfolioCompanies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPortfolioCompany,
    metadata: {
      apiName: "termSheet",
      displayName: "termSheet",
      pluralDisplayName: "termSheet",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "termSheetId",
});

export const linkCapitalCallFundedBy = defineLink({
  apiName: "capitalCallFundedBy",
  one: {
    object: objCapitalCall,
    metadata: {
      apiName: "limitedPartners",
      displayName: "limitedPartners",
      pluralDisplayName: "limitedPartners",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLimitedPartner,
    metadata: {
      apiName: "capitalCall",
      displayName: "capitalCall",
      pluralDisplayName: "capitalCall",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "capitalCallId",
});

export const linkPortfolioCompanyTriggersClawback = defineLink({
  apiName: "portfolioCompanyTriggersClawback",
  one: {
    object: objPortfolioCompany,
    metadata: {
      apiName: "clawbackEvents",
      displayName: "clawbackEvents",
      pluralDisplayName: "clawbackEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClawbackEvent,
    metadata: {
      apiName: "portfolioCompany",
      displayName: "portfolioCompany",
      pluralDisplayName: "portfolioCompany",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "portfolioCompanyId",
});

export const linkDealInvestedInto = defineLink({
  apiName: "dealInvestedInto",
  one: {
    object: objDealPipeline,
    metadata: {
      apiName: "portfolioCompanies",
      displayName: "portfolioCompanies",
      pluralDisplayName: "portfolioCompanies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPortfolioCompany,
    metadata: {
      apiName: "deal",
      displayName: "deal",
      pluralDisplayName: "deal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dealId",
});

export const actionAdvanceDealStage = defineCreateObjectAction({
  objectType: objDealPipeline,
  apiName: "advance-deal-stage",
  displayName: "Advance Deal Stage",
  description: "Moves a deal to the next pipeline stage (sourcing → screening → diligence → ic-review → closed).",
  status: "active",
  parameterConfiguration: {
    dealId: reqStr(),
    dealName: reqStr(),
    targetCompany: reqStr(),
    stage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueCapitalCall = defineCreateObjectAction({
  objectType: objCapitalCall,
  apiName: "issue-capital-call",
  displayName: "Issue Capital Call",
  description: "Creates a new capital call record and notifies all limited partners of the drawdown.",
  status: "active",
  parameterConfiguration: {
    capitalCallId: reqStr(),
    callAmount: reqDbl(),
    callDate: reqTs(),
    dueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteTermSheet = defineCreateObjectAction({
  objectType: objTermSheet,
  apiName: "execute-term-sheet",
  displayName: "Execute Term Sheet",
  description: "Marks a term sheet as executed via e-signature and locks the version.",
  status: "active",
  parameterConfiguration: {
    termSheetId: reqStr(),
    version: reqInt(),
    status: reqStr(),
    governanceValuation: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordKpiUpdate = defineCreateObjectAction({
  objectType: objPortfolioCompany,
  apiName: "record-kpi-update",
  displayName: "Record KPI Update",
  description: "Updates a portfolio company's KPI metrics (revenue, burn rate, valuation) with a new report date.",
  status: "active",
  parameterConfiguration: {
    portfolioCompanyId: reqStr(),
    companyName: reqStr(),
    investedCapital: reqDbl(),
    ownershipPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleClawbackRepayment = defineCreateObjectAction({
  objectType: objClawbackEvent,
  apiName: "settle-clawback-repayment",
  displayName: "Settle Clawback Repayment",
  description: "Records a partial or full repayment against an outstanding GP clawback obligation.",
  status: "active",
  parameterConfiguration: {
    clawbackEventId: reqStr(),
    clawbackAmount: reqDbl(),
    triggerDate: reqTs(),
    repaymentStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
