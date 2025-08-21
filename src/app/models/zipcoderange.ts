export class Zipcoderange {

  public id: number = 0;
  public version: number;
  public restrictionCode: string;
  public lowZipCode: number;
  public highZipCode: number;


  constructor(restrictionCode: string, lowZipCode: number, version: number, highZipCode: number) {

    this.restrictionCode = restrictionCode;
    this.lowZipCode = lowZipCode;
    this.version = version;
    this.highZipCode = highZipCode;

  }

}
