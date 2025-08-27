export interface VpnType {
  id: string;
  name: string;
  iconUrl?: string;
  createdAt: Date;
  configs?: VpnConfig[];
}
export interface VpnConfig {
  id: string;
  filename: string;
  fileUrl: string;
  typeId: string;
  type?: VpnType;
  createdAt: Date;
  type_name: string; // ← Add this
  description?: string; // Also likely missing
}

export interface ScheduledVpnConfig extends VpnConfig {
  is_available: boolean;
  time_until_release: number;
  release_time: string;
  scheduled_release_time?: string;
}
