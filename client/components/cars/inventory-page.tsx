import { InventoryFilters } from "./inventory-filters";
import { InventoryGrid } from "./inventory-grid";
import { InventoryHeader } from "./inventory-header";
import { InventoryPagination } from "./inventory-pagination";

export interface InventoryCar {
  title: string;
  year: string;
  price: string;
  image: string;
  alt: string;
  condition?: string;
  specs?: Array<{
    icon: "local_gas_station" | "settings" | "speed";
    value: string;
  }>;
}

export const inventoryCars: InventoryCar[] = [
  {
    year: "2023",
    title: "Porsche 911 Carrera S",
    price: "$142,000",
    condition: "Pristine",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCfDRsDY0XbyEyUTFXhOB5p1Axxg25m6QRTblqay4xYNDiAAm_4YbAviKL0AkQ_zf72HrHY7uUoWmvxP_bMAI-kiuRZ2nSHOhNnBvcUBnaSdbOjutUIBos6_30S0RYGPWRYmgv4pYL4xgiuFIlhwoQzX9mr5tsiMrqp59RuwqI_zkVsSdME4RE3rYuCkuWRC0NwNM6LStT0uiDW015si_cA3QFlVVuC2iT5n_5vvnznb6U2YJdV9tXXMubuVCmJp5_Gqs4bVe6mWxXw",
    alt:
      "Modern dark grey Porsche 911 parked in a minimalist architectural garage with soft overhead lighting and clean lines",
    specs: [
      { icon: "speed", value: "4,200 km" },
      { icon: "settings", value: "Automatic" },
      { icon: "local_gas_station", value: "Petrol" },
    ],
  },
  {
    year: "2024",
    title: "BMW M4 Competition",
    price: "$118,500",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDKMhpraAAsu4DOSZuFDunZNBoIV3kMBA__sNcXXHrqSU6B8zp5otLtwaovx2O9cKBkLMKb6zsvqsKDzMuIand-qI_XdTmQPlK5HokC_VRS2WLhSiUJ7pFbmTgqot8ICj4TE__gOcrQFZF8vrzTPzvL0MyHYOlPE1hR3yKAWkgXvK42O6tptnpwcqb0aRXX1ZQkHm2vOL6q8t0HXxh8fVx6lgGj5YgYUdWBnHPLdSPTDA7QDPrNKfxbdxNWpd2LXjXLZ6cXTtJCFPc8",
    alt:
      "Front profile of a white BMW M4 Competition in a bright studio setting with soft diffuse lighting highlights",
    specs: [
      { icon: "speed", value: "850 km" },
      { icon: "settings", value: "Automatic" },
    ],
  },
  {
    year: "2022",
    title: "Mercedes-Benz S580",
    price: "$165,000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAkiSnxsfa9xboN6iULZnBy7sQui6RJuAN1V7GcKQtO6TKFwQeEJMG6BEkZC-ksSSDu030t37Wzgo_CHp2t7kN3pAJ9WsAmfezThIL_jdCYWg9qe4DgCKNqvBpS4v-GOMVWgSlAWFG415eSMlAqBPduREScchNPvEgGHl7HQur76hmrsjk2LLerPFEFLTXjGcya82MbbedIumFh-I1WtlOtjYD4PnfTGUWu4lbQjOfN1DAPdO1jOC-XC8PmEdFpFeQN3InKIN3RBlz_",
    alt:
      "Sleek black Mercedes-Benz S-Class sedan captured at dusk in an urban setting with city lights reflecting on the polished paint",
  },
  {
    year: "2023",
    title: "Audi RS6 Avant",
    price: "$158,000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAmfAvalY17rhJRRy0ZLShrBq64-qSrhxm36fbzVay0G8FV2PQaEbH67mSvNiHeHrQeKhoy_w3gQGgyk0QLzJY7BPFvkbh5RrpE6nep3F3DhDb1plqsGb5B1iODx0ex47yB5sbPfwOBRtPHrHlEs4e3PHpzU4kObJONmRxfsGTD1pvQ84AqrgEt81cAJKdX_JS0bx0JKwvuhVKBFPSHAY9Pk_qRBFt8Y1e7CJFK6yJqx0Vaj2CiqUuTIJjJWoILbK4N3yEQG9PU2v7g",
    alt:
      "Luxury Audi RS6 Avant in metallic blue parked on a mountain road with a cinematic low-angle perspective",
  },
  {
    year: "2024",
    title: "Porsche Taycan Turbo S",
    price: "$189,000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDnFZpnvdn575U3lBev0dRjPZYD_MIOoLlmPCroZposHTg9-VxgJXzYV0ZBDcp7r0tfNhYF09AvB-7c6sW1Ev1lOaVyW7HjOc1sS5EcLD88wl3LgG6ZwJxnIrTBtG_3Qe7SOajZpNQ2qEVtbaRqdcSKU2RduK22-omGIYcwbubr9pUF1QlYk5KvTQTc94E0wtfJgpJjEbCPlQMJxhcUTbpC8YyG11sXj0njnbi3H-4zGv9Q6HmlY7gubSIndfdOfIGUMBFPNDBVDcl5",
    alt:
      "Sleek Porsche Taycan in a modern concrete setting with dramatic shadows and sharp architectural lines",
  },
  {
    year: "2023",
    title: "Range Rover Vogue SE",
    price: "$210,000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCMHLkCODrDufb7g9MM37NcsXXswJ359SgYr7Fwug4Ien_XnqXJeX1IZkXNngM3c9qgQMt-bpEYWHHrGMwYOF4NAFg4BSMehCUlEXVphgX9djn0Pk155-SVTrWrMJS-jD794laIOSnhp1M8h1P6cZut2Mo7tK35ofFko6KrdS-mWnqQGCLo5CwHHQWUCKCQRryhoJnKqhsogrEfrpDYQOI2hYzRCim4SWINGWC5Vfd26WVI1BY9e2iWdxIKBe2tMOH6KcNYtX0vgM96",
    alt:
      "Modern Range Rover Vogue in dark green driving through a misty forest road with soft light filtering through trees",
  },
  {
    year: "2021",
    title: "Aston Martin Vantage",
    price: "$128,000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCCJuGd8clAB7_TmBLhPD0ep39Bg5yHFeMAHzCxliGdG4Od2up1RnnjcLNvtzQGJ8ZDQrF29BTXVr6jc1xP7-rl2vTy_CeiOX88nvMhin_LWkyWAWXgbvJj6uwZOwORisZSRxg_6_l4fe2vSBAoNsYDgeX7yAk0vR-vlVDWaEQUP4yZw8wnFI99zfmsWMuLVXui7aZ3FQQuNOD-1ZjaN11YKVyoV8oWe1Je1At8uj22cp9lYR3999CuW5Nq-y8RNrKUCtULoebjJtRf",
    alt:
      "Interior luxury detail of a high-end sports car leather seat with meticulous stitching and metallic accents",
  },
  {
    year: "2024",
    title: "Audi e-tron GT",
    price: "$104,000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAlhpwz5B0FWqfnVOFqoyTFOd8ygcx3cLBPoMYdtz02gm4Sy1z4gLMl12ALkUi3smH6YbxHHQqToi1yo2Ydr3cZ2_HgnKhS26OkplpPEOtHjC4eePYuiR88KQhaBapo_WqZoe1zYYT5U5hhcdQNf0uQ8tka9ih-z2qI1M_mHGeEycCGdJGoSwskPtJiY-ZlzSqa0Qg3XAndsQ3O9Y1GJ0CRcO6wqkn6bYXg7ke7cb72mPXEfFLBhGH5K1T27zQpP_YrFQZ5Dh8gSnPT",
    alt:
      "Modern Audi e-tron GT in metallic silver charging at a high-tech station at night with neon blue accents",
  },
  {
    year: "1964",
    title: "Porsche 356 Vintage",
    price: "$275,000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBB_bw3ENwjWWg20M3LmnT9mV5bGgijyIL_3PxnBqCFozkhD5iVzwkDQY1PvsnI31SqT_o6skVg0Hs3n9QPtGF97Yr8h3ZEGopZu8Gjm3o9atFw_Ar0ONNaodlQkHPC880chQnTPG3gJjSa1ds-8f-vN09OvfhBCt5tKgeTd9Hoj1_l47N4pG2FnPrmkFrIPuurvlD28C2jKs2kbIVwrRD5qiAo5twlfliW-mTkQV8oCwo8mH44wj6iwcM9ikxWSIA8GSyB76TM1IAu",
    alt:
      "Classic silver Porsche 356 in a bright open showroom with polished marble floors and tall glass windows",
  },
  {
    year: "2023",
    title: "Mercedes-AMG G63",
    price: "$245,000",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBkFZSSEvHCb7IW2-7AOXgIslqDGmzh8OWrmxqEcuTen2u7erivmLMLg8HLHJQ1dcZCsHOnKGCP6G2ErCHYlKSYor-ysebNIwCTXoQ7dYk694R3urRRl8b6IjKeTgj7U9mzq294Loh8SsmI1o-4j7_5aLG7dCqAVqwbRUPd016BDUpGaAPkqv4HdWsymguBZtBw4B30Uxjv18C-Dr-glNa3u-MNPTwigtOWpX_P_Ki4mqBB5-DVnKfyTBaAbOrMRENCoBz9R8693TRN",
    alt:
      "Luxury Mercedes-AMG G63 in matte black driving on a rugged coastal road at sunset with golden light highlights",
  },
];

export function InventoryPage() {
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-4">
      <aside className="lg:col-span-1">
        <InventoryFilters />
      </aside>
      <div className="lg:col-span-3">
        <InventoryHeader />
        <InventoryGrid cars={inventoryCars} />
        <InventoryPagination />
      </div>
    </div>
  );
}