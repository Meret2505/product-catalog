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
}
