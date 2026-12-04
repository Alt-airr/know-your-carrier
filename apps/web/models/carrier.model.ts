export interface IGetCarrierEndpointsParams {
  identifier: string;
}

export const getCarrierEndpoints = ({ identifier }: IGetCarrierEndpointsParams) =>
  ({
    PROFILE: `/v1/carriers/${encodeURIComponent(identifier)}`,
  }) as const;
