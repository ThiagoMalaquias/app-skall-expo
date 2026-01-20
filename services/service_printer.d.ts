export default class PrinterService {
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
