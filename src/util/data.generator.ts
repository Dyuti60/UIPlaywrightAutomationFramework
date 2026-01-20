import { PINCODE_MAP } from "./pincode.map";
  /**
   * Address, District, Pincode and Post Office Generator:
   */


export default class DataGenerator {

  /* ---------- BASIC HELPERS ---------- */

  private static randomFromArray<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  private static randomNumber(length: number): string {
    return Math.floor(
      Math.pow(10, length - 1) +
      Math.random() * 9 * Math.pow(10, length - 1)
    ).toString();
  }

  /* ---------- PERSON ---------- */

  static firstName(): string {
    const names = [
      'Amit', 'Rohit', 'Saptami', 'Anita',
      'Rahul', 'Priya', 'Neha', 'Suresh','Sujay', 'Bikash','Subhashish','Saudamini',
      'Kamlesh','Hrishi','Abhijit','Gyanesh','Ronojit','Debasish','Pratik','Brtadeep',
      'Anish','Sonu','Saheli','Ranjan'
    ];
    return this.randomFromArray(names);
  }

  static lastName(): string {
    const names = [
      'Sharma', 'Das', 'Dutta', 'Ghosh',
      'Verma', 'Singh', 'Patel','Halder','Pandit',
      'Pal','Bhattacharjee','Banerjee','Swain'
    ];
    return this.randomFromArray(names);
  }

  static fullName(): string {
    return `${this.firstName()} ${this.lastName()}`;
  }

  /* ---------- CONTACT ---------- */

  static email(): string {
    return `test_${Date.now()}@yopmail.com`;
  }

  static mobileNumber(): string {
    const firstDigits = ['6', '7', '8', '9'];
    return (
      this.randomFromArray(firstDigits) +
      this.randomNumber(9)
    );
  }

  /* ---------- ADDRESS ---------- */

  static state(): string {
    const states = [
      'ASSAM',
      'WEST BENGAL',
      'ODISHA'
    ];
    return this.randomFromArray(states);
  }

  static district(): string {
    const districts = [
      'JORHAT',
      'GUWAHATI',
      'NADIA',
      'BANGALORE URBAN',
      'MUMBAI SUBURBAN'
    ];
    return this.randomFromArray(districts);
  }

  static pincode(): string {
    const code = [
        '713142','721504','722101','722102','722121','722122','722132','722133','722134','722135',
        '722136','722137','722138','722139','722140','722141','722142','722143','722144','722146',
        '722147','722148','722149','722150','722151','722152','722153','722154','722155','722156',
        '722157','722158','722160','722161','722162','722164','722173','722183','722201','722202',
        '722203','722204','722205','722206','722207','722208','752120','753001','753002','753003',
        '753004','753006','753007','753008','753009','753010','753011','753012','753013','753014',
        '753015','753016','754001','754002','754003','754004','754005','754006','754007','754008',
        '754009','754010','754011','754013','754018','754021','754022','754025','754026','754027',
        '754028','754029','754030','754031','754032','754034','754035','754037','754071','754100',
        '754105','754109','754112','754130','754131','754200','754201','754202','754203','754204',
        '754205','754206','754207','754208','754209','754221','754290','754293','754295','754297',
        '754298','765019','751001','751002','751003','751004','751005','751006','751007','751008',
        '751009','751010','751011','751012','751013','751014','751015','751016','751017','751018',
        '751019','751020','751021','751022','751023','751024','751025','751026','751028','751029',
        '751030','751031','751032','751033','751034','752018','752019','752020','752021','752022',
        '752023','752027','752030','752031','752034','752035','752037','752038','752050','752054',
        '752055','752056','752057','752060','752061','752062','752064','752066','752100','752101',
        '752102','752103','752114','752115','754012','700001','700002','700003','700004','700005',
        '700006','700007','700008','700009','700010','700011','700012','700013','700014','700015',
        '700016','700017','700018','700019','700020','700021','700022','700023','700024','700025',
        '700026','700027','700028','700029','700030','700031','700032','700033','700034','700036',
        '700037','700038','700040','700041','700042','700043','700044','700045','700046','700047',
        '700050','700052','700053','700054','700060','700061','700062','700063','700066','700067',
        '700068','700069','700071','700072','700073','700075','700078','700082','700085','700086',
        '700087','700088','700091','700092','700094','700095','700099','700105','700107','900099'
    ];
    return this.randomFromArray(code);
  }

  static addressLine(): string {
    return `${Math.floor(Math.random() * 200)}, ${this.district()} Road`;
  }

  static fullAddress() {
    return {
      addressLine: this.addressLine(),
      district: this.district(),
      state: this.state(),
      pincode: this.pincode()
    };
  }

  /**
   * Address, District, Pincode and Post Office Generator:
   */
static locationByState(
  state: string
): {
  state: string;
  district: string;
  postOffice: string;
  pincode: string;
} {

  const districts = PINCODE_MAP[state];

  if (!districts || districts.length === 0) {
    throw new Error(`No districts found for state: ${state}`);
  }

  // Pick random district
  const district =
    districts[Math.floor(Math.random() * districts.length)];

  if (!district.offices || district.offices.length === 0) {
    throw new Error(`No post offices found for district: ${district.district}`);
  }

  // Pick random post office
  const office =
    district.offices[Math.floor(Math.random() * district.offices.length)];

  return {
    state,
    district: district.district,
    postOffice: office.postOffice,
    pincode: office.pincode
  };
}
  /* ---------- AUTH / MISC ---------- */

  static password(): string {
    return `T${this.randomNumber(2)}e${this.randomNumber(2)}s${this.randomNumber(2)}t${this.randomNumber(2)}@${this.randomNumber(2)}`;
  }

  static randomAlphaNumeric(length = 8): string {
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    return Array.from({ length })
      .map(() => chars.charAt(Math.floor(Math.random() * chars.length)))
      .join('');
  }
}
