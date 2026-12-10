/**
 * 定期預金キャンペーン ダミーデータ（Step 2）
 * ローカル直開き（file://）でも動作するよう、window.DEPOSIT_CAMPAIGNS に定義します。
 * ※ 掲載している金融機関名・商品名・金利・URLはすべてシミュレーション用のダミーデータです。
 */
(function (global) {
  "use strict";

  global.DEPOSIT_CAMPAIGNS = [
    // --- Step 1から継承（5件） ---
    {
      id: "wakaba-1y-campaign",
      bankName: "わかば地方銀行",
      bankType: "地方銀行",
      productName: "特別金利キャンペーン定期（1年）",
      years: 1,
      ratePercent: 1.20,
      normalRatePercent: 0.30,
      compounding: "simple",
      rateCategory: "キャンペーン金利",
      minAmount: 100000,
      maxAmount: 10000000,
      bonusRate: 0.15,
      bonusCondition: "公式アプリ登録＋Web通帳切替",
      newMoneyRule: {
        type: "all",
        value: null,
        note: "全額、他行からの振込または現金等の新規資金でのお預け入れが必要です。"
      },
      endDate: "2026-12-31",
      officialUrl: "https://example.jp/wakaba-bank/campaign-1y",
      verified: true,
      postMaturityNote: "初回満期後は自動継続となり、継続日のスーパー定期店頭表示金利（通常金利）が適用されます。"
    },
    {
      id: "midori-shinkin-1y",
      bankName: "みどり信用金庫",
      bankType: "信用金庫",
      productName: "スーパー定期（1年）",
      years: 1,
      ratePercent: 0.55,
      normalRatePercent: 0.55,
      compounding: "simple",
      rateCategory: "通常金利",
      minAmount: 10000,
      maxAmount: null,
      bonusRate: 0,
      bonusCondition: null,
      newMoneyRule: {
        type: "none",
        value: null,
        note: "新規資金の条件はありません（既存預金からの預け替えのみでも利用可能）。"
      },
      endDate: null,
      officialUrl: "https://example.jp/midori-shinkin/super-1y",
      verified: true,
      postMaturityNote: "満期後は継続日の店頭表示金利で自動継続されます。"
    },
    {
      id: "sakura-shinkin-3y",
      bankName: "さくら信用金庫",
      bankType: "信用金庫",
      productName: "スーパー定期（3年・単利型）",
      years: 3,
      ratePercent: 0.85,
      normalRatePercent: 0.85,
      compounding: "simple",
      rateCategory: "通常金利",
      minAmount: 10000,
      maxAmount: null,
      bonusRate: 0.05,
      bonusCondition: "インターネットバンキングからの預入",
      newMoneyRule: {
        type: "none",
        value: null,
        note: "新規資金の条件はありません（既存預金からの預け替え可）。"
      },
      endDate: null,
      officialUrl: "https://example.jp/sakura-shinkin/super-3y",
      verified: true,
      postMaturityNote: "満期後は継続日の店頭表示金利（通常金利）で自動継続されます。"
    },
    {
      id: "minato-bank-3y-campaign",
      bankName: "みなと地方銀行",
      bankType: "地方銀行",
      productName: "ステップ定期3年（キャンペーン複利型）",
      years: 3,
      ratePercent: 1.35,
      normalRatePercent: 0.45,
      compounding: "semiannual",
      rateCategory: "キャンペーン金利",
      minAmount: 300000,
      maxAmount: 5000000,
      bonusRate: 0.10,
      bonusCondition: "インターネットバンキング新規または既存契約",
      newMoneyRule: {
        type: "ratio",
        value: 0.5,
        note: "お預入額の50%以上が新規資金である必要があります。"
      },
      endDate: "2027-01-05",
      officialUrl: "https://example.jp/minato-bank/step-3y",
      verified: true,
      postMaturityNote: "特別金利は初回満期まで。自動継続後は継続日の通常金利が適用されます。"
    },
    {
      id: "asahi-bank-5y-campaign",
      bankName: "あさひ地方銀行",
      bankType: "地方銀行",
      productName: "プレミアム5年定期（キャンペーン複利型）",
      years: 5,
      ratePercent: 1.50,
      normalRatePercent: 0.55,
      compounding: "semiannual",
      rateCategory: "キャンペーン金利",
      minAmount: 500000,
      maxAmount: 5000000,
      bonusRate: 0.15,
      bonusCondition: "給与振込または年金受取口座の指定",
      newMoneyRule: {
        type: "all",
        value: null,
        note: "全額新規資金が条件です（当行の既存定期・普通預金からの振替は対象外）。"
      },
      endDate: "2027-03-31",
      officialUrl: "https://example.jp/asahi-bank/premium-5y",
      verified: true,
      postMaturityNote: "満期後は自動継続時の店頭表示金利（通常金利）が適用されます。"
    },

    // --- Step 2で拡充（5件追加・計10件） ---
    {
      id: "hikari-shinkin-1y-winter",
      bankName: "ひかり信用金庫",
      bankType: "信用金庫",
      productName: "冬のボーナス応援定期（1年）",
      years: 1,
      ratePercent: 1.30,
      normalRatePercent: 0.35,
      compounding: "simple",
      rateCategory: "キャンペーン金利",
      minAmount: 500000,
      maxAmount: 3000000,
      bonusRate: 0.20,
      bonusCondition: "しんきんアプリ登録＋Webお知らせ設定",
      newMoneyRule: {
        type: "min_amount",
        value: 500000,
        note: "1口につき新規資金50万円以上を含めれば、残額は既存預金との合算で預入可能です。"
      },
      endDate: "2026-12-25",
      officialUrl: "https://example.jp/hikari-shinkin/winter-1y",
      verified: true,
      postMaturityNote: "特別金利は初回満期日まで。自動継続後は通常金利（店頭表示金利）となります。"
    },
    {
      id: "kaede-bank-1y-winter",
      bankName: "かえで地方銀行",
      bankType: "地方銀行",
      productName: "ウィンター特別定期（1年・預け替え応援）",
      years: 1,
      ratePercent: 1.05,
      normalRatePercent: 0.28,
      compounding: "simple",
      rateCategory: "キャンペーン金利",
      minAmount: 100000,
      maxAmount: 10000000,
      bonusRate: 0.10,
      bonusCondition: "デジタル通帳（紙通帳レス）利用",
      newMoneyRule: {
        type: "ratio",
        value: 0.3,
        note: "預入総額の30%以上が新規資金であれば対象です。"
      },
      endDate: "2027-02-28",
      officialUrl: "https://example.jp/kaede-bank/winter-1y",
      verified: true,
      postMaturityNote: "初回満期日以降は自動継続時の通常金利が適用されます。"
    },
    {
      id: "suzuran-shinkin-3y-grow",
      bankName: "すずらん信用金庫",
      bankType: "信用金庫",
      productName: "じっくり育てる3年定期（複利型）",
      years: 3,
      ratePercent: 1.25,
      normalRatePercent: 0.40,
      compounding: "semiannual",
      rateCategory: "キャンペーン金利",
      minAmount: 300000,
      maxAmount: 10000000,
      bonusRate: 0.15,
      bonusCondition: "アプリ連携または出資会員加入",
      newMoneyRule: {
        type: "min_amount",
        value: 1000000,
        note: "預け替え1口につき新規資金100万円以上が必要です。"
      },
      endDate: "2027-01-31",
      officialUrl: "https://example.jp/suzuran-shinkin/grow-3y",
      verified: false,
      postMaturityNote: "満期後は店頭表示金利で自動継続されます。最新条件は公式サイト等でご確認ください。"
    },
    {
      id: "nagisa-bank-5y-normal",
      bankName: "なぎさ地方銀行",
      bankType: "地方銀行",
      productName: "長期安心5年定期（複利型）",
      years: 5,
      ratePercent: 1.00,
      normalRatePercent: 1.00,
      compounding: "semiannual",
      rateCategory: "通常金利",
      minAmount: 100000,
      maxAmount: null,
      bonusRate: 0.05,
      bonusCondition: "インターネットバンキングでの作成",
      newMoneyRule: {
        type: "none",
        value: null,
        note: "新規資金の条件なし。既存預金の預け替えのみでもご利用いただけます。"
      },
      endDate: null,
      officialUrl: "https://example.jp/nagisa-bank/long-5y",
      verified: true,
      postMaturityNote: "満期後は継続日のスーパー定期5年（複利型）店頭表示金利が適用されます。"
    },
    {
      id: "wakaba-bank-5y-mirai",
      bankName: "わかば地方銀行",
      bankType: "地方銀行",
      productName: "みらい5年キャンペーン定期（複利型）",
      years: 5,
      ratePercent: 1.45,
      normalRatePercent: 0.50,
      compounding: "semiannual",
      rateCategory: "キャンペーン金利",
      minAmount: 1000000,
      maxAmount: 10000000,
      bonusRate: 0.10,
      bonusCondition: "公式アプリ登録＋Web通帳切替",
      newMoneyRule: {
        type: "ratio",
        value: 0.5,
        note: "お預入金額の50%以上が新規資金である必要があります。"
      },
      endDate: "2026-12-28",
      officialUrl: "https://example.jp/wakaba-bank/mirai-5y",
      verified: false,
      postMaturityNote: "初回満期後は継続日の店頭表示金利（通常金利）が適用されます。"
    }
  ];
})(window);
