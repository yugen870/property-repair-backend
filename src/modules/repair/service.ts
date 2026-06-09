export interface RepairTicketDraft {
  communityName: string;
  buildingNo: string;
  issueType: string;
  emergencyLevel: number;
}

export interface DispatchSuggestion {
  teamCode: string;
  visitWithinHours: number;
  needSupervisor: boolean;
}

export class RepairService {
  buildDispatchSuggestion(draft: RepairTicketDraft): DispatchSuggestion {
    return {
      teamCode: draft.issueType === "electrical" ? "ELECTRIC" : "GENERAL",
      visitWithinHours: draft.emergencyLevel >= 4 ? 2 : 24,
      needSupervisor: draft.emergencyLevel === 5,
    };
  }
}
