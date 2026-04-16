export interface CarDetailData {
  id: number;
  title: string;
  edition: string;
  price: string;
  mainImageUrl: string;
  galleryImages: string[];
  remainingPhotoCount: number;
  technicalSpecifications: Array<{
    label: string;
    value: string;
    striped?: boolean;
  }>;
  expertise: {
    label: string;
    title: string;
    description: string;
  };
  tramer: {
    label: string;
    title: string;
    description: string;
  };
  location: {
    label: string;
    showroom: string;
    mapImageUrl: string;
  };
  actions: {
    schedulePath: string;
    whatsappUrl: string;
  };
}

export const defaultCarDetail: CarDetailData = {
  id: 1,
  title: "Range Rover SV",
  edition: "2024 Prestij Paketi",
  price: "$184,500",
  mainImageUrl:
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDhbIXX3kPHyjSQ09PmsOKZfERaporabIEmcieG5QoLjF-GslaEii4cudUEZjj7_TPukevDQTGbLJkvFeLPRtZE8AifPSFrzJwo0FZhiHJzkbd5oGFl1a32Dsj346nSzMp3fFujcYKvGQ_BrvbgzOnWOhvjkz1NPtSkHmvSN81OA1jC7_iOS2jdM6gaAf_f1jihnW0OJqYsjM9ARgZ3b4Ies4TbiN6zxvSnVfCH_hQFI7PEAcRW5d9II0tdJ32w1zLWJTig3PkQAUL-",
  galleryImages: [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDGiOQVgVj28EIej-2TwQBYgDX3RAjJE8TbmOfrC-36rpAAhbK5ePjr2WcI6YB5Chg1SqIFNgQgPJI68FoExti0aUinnEXf9KT6Db27ROItYljiN7iC2prDtitQ7WW2gYB2UvfzFxGTcz5tCfYyszChJs2dAFyfJClDY-NltpGuE8oBBJH5QPx0JxyEmgJpyDmcUji0jn1XKKCICpib-vksWz-GjvhQEcUs0ibejFbVzVoR9lnEf6Omg6wJG3Zl40QlwkqDHNawEwcX",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCIpCfSNT0ZY0zIvCdLWGDCnn4vTWkqSkmGjOB5HWydYhT3I0mULxbHrpUGR3TMMmpKHtUJ8QL7Td3jp3fX-uhQETRWNW4SORSTJOXSzqkYI8c8UismiHEvADSoY9lIoKEvld8qthstQKEhecgDVcUOYf0FISoD5Fqk6WS7dTn_KGFX_DPWrfJjZW5Odgu1B_Lh8gK_PvcEjgXWUCgXjXH05cfPPW-5LuheSqeAUB1hT-uvR_aqvX7ATSxvHqDNL-AtFWhMBPRFfdBO",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAl5qHfDx_hhd0UbdI4TyPLK3e6pYW1j3dnYshbm2MUHwedD2fCLPhwnkqFjfPBkHupu4o4HnbNv0xVWIjIoV37_10lJYayhvRFe9fAZExJMC1zTITIUff5doDlUxaHG1d04W5tNPd-Ti3VOuv6HUYi0O8XAuQ4Rdt9uAmfZ5he6V5lEkmWZkjJzyjKsTuWgaY-JE-jyc71LeE1q8gJLVLnYKeTVFGlnz3VuP3gg2AXtWDPeLMkuRxK6AOPO7J0RPp-OXWOq6AFl4e1",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuAzN9iWELPPfc0alj9pMz0zMJirDIhl8Kwiw_sZH4TplPHHu_s87rV82nkCH6ozlrktiJmAO9CY4y1XjonIwWFT5FbCOgAgLm9sR8v1mjv_2nleZQ97llFXLOhuziJRJut8VVhKV17ShRmFfHDStrGirc9B-_dZhcQwwyqcpWf67IoYsv4-ETANWG2smZ0SD1DW7_NKz2KAmStp8j8nPCognNtYLJcLzbqTT_RzDgfNg5t7EmLyVxZ5kZ9MR18Lxnda4qKsz_t48sMG",
  ],
  remainingPhotoCount: 12,
  technicalSpecifications: [
    { label: "Motor", value: "4.4L V8 Twin-Turbo", striped: true },
    { label: "Beygir Gucu", value: "606 BG" },
    { label: "Yakit Turu", value: "Benzin / Mild Hybrid", striped: true },
    { label: "Sanziman", value: "8 Ileri Otomatik" },
    { label: "Kilometre", value: "1.240 mi", striped: true },
  ],
  expertise: {
    label: "Ekspertiz",
    title: "Kusursuz Kondisyon",
    description:
      "Yetkili uzmanlar tarafindan tam kontrol yapildi. Herhangi bir kusur tespit edilmedi.",
  },
  tramer: {
    label: "Tramer",
    title: "Kayit: 0,00 TL",
    description:
      "Temiz kayit. Sigorta hasari veya onceki kaza bilgisi bulunmuyor.",
  },
  location: {
    label: "Konum",
    showroom: "Istanbul Showroom - Zincirlikuyu",
    mapImageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCwRvzU1aFrGIlKXO1OeNw_CDdmOfQbPxfku7mgWeOyK_bXjxbAPABupiY7wDH9tvaCnESr64NGCYSOuEqKOB0fGIcTFSMi577x7_c23eSDIJoLsdbnrHI1ypUl1RLbfYXL_9vAH254Su-NEZw3bXaja0C4pJLdPON4SA7NPfaLG7Sj2qdnPk0XSHSxxtfOn_5hVEFae72goktlP8P6MgGqsnRAc5JQk8-EIxk4US_00UDbsinb9T30U-Lg31AywDA_Wx006STTc7TX",
  },
  actions: {
    schedulePath: "/contact",
    whatsappUrl: "https://wa.me/?text=I%27m%20interested%20in%20the%202024%20Range%20Rover%20SV",
  },
};

export function mergeCarDetail(
  fallback: CarDetailData,
  incoming: Partial<CarDetailData>,
  carId: number,
): CarDetailData {
  return {
    ...fallback,
    ...incoming,
    id: Number.isFinite(carId) ? carId : fallback.id,
    actions: {
      ...fallback.actions,
      ...incoming.actions,
    },
    expertise: {
      ...fallback.expertise,
      ...incoming.expertise,
    },
    galleryImages:
      incoming.galleryImages && incoming.galleryImages.length > 0
        ? incoming.galleryImages
        : fallback.galleryImages,
    location: {
      ...fallback.location,
      ...incoming.location,
    },
    technicalSpecifications:
      incoming.technicalSpecifications && incoming.technicalSpecifications.length > 0
        ? incoming.technicalSpecifications
        : fallback.technicalSpecifications,
    tramer: {
      ...fallback.tramer,
      ...incoming.tramer,
    },
  };
}