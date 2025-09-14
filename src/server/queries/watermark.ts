

export interface WatermarkConfig {
  enabled: boolean;
  position: string;
  sizePercentage: number;
  logoUrl: string;
}

export const getWatermarkConfig = (): WatermarkConfig => {
  return {
  "enabled": false,
  "position": "center",
  "sizePercentage": 25,
  "logoUrl": "https://inmobiliariaacropolis.s3.us-east-1.amazonaws.com/branding/logo_transparent_1757759493175_rWPnQm.png"
};
}