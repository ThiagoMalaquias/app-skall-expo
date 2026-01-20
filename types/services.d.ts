declare module '../services/service_printer' {
  class PrinterService {
    sendStartConnectionPrinterIntern(): Promise<any>;
    sendPrinterText(
      text: string,
      align: string,
      isBold: boolean,
      isUnderline: boolean,
      fontFamily: string,
      fontSize: number
    ): Promise<any>;
    jumpLine(quant: number): Promise<void>;
    cutPaper(quant: number): Promise<void>;
  }
  export default PrinterService;
}

declare module '../services/services_tef/sitefReturn' {
  class SitefReturn {
    convertJSONtoMSITEF(json: any): any;
    receiveResultInJSON(resultInJSON: string): void;
    vIAESTABELECIMENTO(): string;
    setCodTrans(cODTRANS: string): void;
    getcODAUTORIZACAO(): string;
    cOMPDADOSCONF(): string;
    bANDEIRA(): string;
    nUMPARC(): string;
    cODTRANS(): string;
    rEDEAUT(): string;
    nSUSITEF(): any;
    vIACLIENTE(): string;
    vLTROCO(): any;
    tipoPARC(): any;
    getcODRESP(): string;
    nSUHOST(): any;
    getNameTransCod(): string;
  }
  export default SitefReturn;
}

declare module '../services/services_tef/sitefController' {
  class SitefController {
    sitefFormat: any;
    sitefEntrys: any;
    sendFunctionsToAndroid(mapParam: any): void;
    sendParamsSitef(functionSitef: any): void;
  }
  export default SitefController;
}
