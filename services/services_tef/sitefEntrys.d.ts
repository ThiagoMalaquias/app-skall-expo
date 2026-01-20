export default class SitefEntrys {
  value: string;
  numberInstallments: number;
  ip: string;
  paymentMethod: string;
  installmentsMethod: string;
  empresaSitef: string;
  getValue(): string;
  getNumberInstallments(): number;
  getIp(): string;
  getPaymentMethod(): string;
  getInstallmentsMethods(): string;
  getEmpresaSitef(): string;
  setValue(value: string): void;
  setNumberInstallments(numberInstallments: number): void;
  setIp(ip: string): void;
  setEmpresaSitef(empresaSitef: string): void;
  setPaymentMethod(paymentMethod: string): void;
  setInstallmentsMethods(installmentsMethod: string): void;
}
