import React, { useState } from "react";
import { RefreshCw, BookOpen, Award, ChevronLeft } from "lucide-react";
import styles from "./index.module.scss";

/* ===== 型定義 ===== */
type Question = {
  id: number;
  question: string;
  options: string[];
  answer: number;
};

/* ===== 問題データ ===== */
const allQuestions: Question[] = [
  {
    id: 1,
    question:
      "データベース管理システムにおける排他制御の目的として、適切なものはどれか。",
    options: [
      "複数のプログラムが同一のデータを同時にアクセスしたときに、データの不整合が生じないようにする。",
      "データとプログラムを相互に独立させることによって、システムの維持管理を容易にする。",
      "誤ってデータを修正したり、データを故意に改ざんされたりしないようにする。",
      "データの機密のレベルに応じて、特定の人しかアクセスできないようにする。",
    ],
    answer: 0,
  },
  {
    id: 2,
    question:
      'パスワードの解読方法の一つとして、全ての文字の組合せを試みる総当たり攻撃がある。"A"から"Z"での26種類の文字を使用できるパスワードにおいて、文字数を4文字から6文字に増やすと、総当たり攻撃でパスワードを解読するための最大の試行回数は何倍になるか。',
    options: ["52", "676", "24", "2"],
    answer: 1,
  },
  {
    id: 3,
    question:
      "a, b, c, d, e, f の6文字を任意の順で1列に並べたとき、aとbが隣同士になる場合は、何通りか。",
    options: ["720", "240", "1440", "12"],
    answer: 1,
  },
  {
    id: 4,
    question:
      "0mmから1,000mmまでの長さを1mm単位で表すには、少なくとも何ビット必要か。",
    options: ["1000", "10", "4", "1001"],
    answer: 1,
  },
  {
    id: 5,
    question:
      "下から上へ品物を積み上げて、上にある品物から順に取り出す装置(スタック)がある。最初は何も積まれていない状態から開始して、a, b, c の順で三つの品物が到着する。POP操作で取り出される品物の順番としてあり得ないものはどれか。",
    options: ["c, b, a", "c, a, b", "a, b, c", "b, a, c"],
    answer: 1,
  },
  {
    id: 6,
    question:
      "あるキューに要素33、要素27及び要素12の三つがこの順序で格納されている。このキューに要素45を追加した後に要素を二つ取り出す。2番目に取り出される要素はどれか。",
    options: ["12", "33", "27", "45"],
    answer: 2,
  },
  {
    id: 7,
    question: "PCのCPUに関する記述のうち、適切なものはどれか。",
    options: [
      '32ビットCPUや64ビットCPUの"32"や"64"は、CPUの処理速度を示す。',
      '1GHz CPUの"1GHz"は、そのCPUが処理のタイミングを合わせるための信号を1秒間に10億回発生させて動作することを示す。',
      '一次キャッシュや二次キャッシュの"一次"や"二次"は、CPUがもつキャッシュメモリ容量の大きさの順位を示す。',
      'デュアルコアCPUやクアッドコアCPUの"デュアル"や"クアッド"は、CPUの消費電力を1/2、1/4の省エネモードに切り替えることができることを示す。',
    ],
    answer: 1,
  },
  {
    id: 8,
    question:
      "32ビットCPU及び64ビットCPUに関する記述のうち、適切なものだけを全て挙げたものはどれか。\na. 64ビットCPUの方が取り扱えるメモリ空間の理論上の上限は大きい。\nb. 64ビットCPUを搭載したPCで動作する32ビット用のOSはない。\nc. USBメモリの読み書きの速度は、64ビットCPUの方が2倍速い。",
    options: ["a, b", "b, c", "a", "c"],
    answer: 2,
  },
  {
    id: 9,
    question:
      "DRAM, ROM, SRAM, フラッシュメモリのうち、電力供給が途絶えても内容が消えない不揮発性メモリはどれか。",
    options: [
      "DRAMとフラッシュメモリ",
      "DRAMとSRAM",
      "ROMとフラッシュメモリ",
      "ROMとSRAM",
    ],
    answer: 2,
  },
  {
    id: 10,
    question:
      "インタフェースの規格のうち、接続ケーブルなどによる物理的な接続を必要としない規格だけを全て挙げたものはどれか。\n1. Bluetooth 2. IEEE1394 3. IrDA 4. USB3.0",
    options: ["1, 3", "3, 4", "1, 2", "2, 3"],
    answer: 0,
  },
  {
    id: 11,
    question: "バッチ処理の説明として、適切なものはどれか。",
    options: [
      "複数のコンピュータやプロセッサに処理を分散して、実行時間を短縮する方式",
      "利用者からの処理要求に応じて、あたかも対話をするように、コンピュータが処理を実行して作業を進める処理方式",
      "データの処理要求があれば即座に処理を実行して、制限時間内に処理結果を返す方式",
      "一定期間又は一定量のデータを集め、一括して処理する方式",
    ],
    answer: 3,
  },
  {
    id: 12,
    question:
      "クライアントサーバシステムにおいて、サーバ側で処理することが最も適切な処理はどれか。",
    options: [
      "印刷結果のプレビュー処理",
      "プルダウンメニューの表示処理",
      "データベースの更新処理",
      "入力されたデータの形式チェック処理",
    ],
    answer: 2,
  },
  {
    id: 13,
    question:
      "あるシステムにおいて、MTBFとMTTRがどちらも1.5倍になったとき、稼働率はどうなるか。",
    options: ["1.5倍になる。", "2/3倍になる。", "2倍になる。", "変わらない。"],
    answer: 3,
  },
  {
    id: 14,
    question:
      "システムの信頼性向上のためには、障害が起きないようにする対策と、障害が起きてもシステムを動かし続ける対策がある。障害が起きてもシステムを動かし続けるための対策はどれか。",
    options: [
      "故障しにくい装置に置き換える。",
      "システムを構成する装置を二重化する。",
      "装置の定期保守を組み入れた運用を行う。",
      "操作手順書を作成して、オペレータが操作を誤らないようにする。",
    ],
    answer: 1,
  },
  {
    id: 15,
    question:
      "利用者がPCの電源を入れてから、そのPCが使える状態になるまでを四つの段階に分けたとき、最初に実行される段階はどれか。",
    options: [
      "OSの読込み",
      "デバイスドライバの読込み",
      "ウイルス対策ソフトなどの常駐アプリケーションソフトの読込み",
      "BIOSの読込み",
    ],
    answer: 3,
  },
  {
    id: 16,
    question:
      "バックアップ取得に要する時間の合計は何分か。\n条件:ファイルは6,000個、1個3Mバイト。1日1,000個更新。複写速度10Mバイト/秒。月～木は更新分のみ、金曜日は全体",
    options: ["150", "35", "25", "50"],
    answer: 3,
  },
  {
    id: 17,
    question: "OSS(Open Source Software)であるDBMSはどれか。",
    options: ["Android", "Firefox", "MySQL", "Thunderbird"],
    answer: 2,
  },
  {
    id: 18,
    question:
      "OSS(Open Source Software)の利用に関する記述のうち、適切なものはどれか。",
    options: [
      "OSSの利用者は、そのOSSを販売したり、無料配布したりすることはできない。",
      "OSSを遺伝子研究分野で利用することはできない。",
      "公開されているOSSを改良した派生ソフトウェアをOSSとして公開できる。",
      "OSSの利用者は、開発者にソフトウェアの対価を支払う義務を負う。",
    ],
    answer: 2,
  },
  {
    id: 19,
    question: "3Dプリンタの特徴として、適切なものはどれか。",
    options: [
      "3D効果がある画像を、平面に印刷する。",
      "レーザによって、空間に立体画像を表示する。",
      "立体物の曲面などに、画像を印刷する。",
      "3次元データを用いて、立体物を造形する。",
    ],
    answer: 3,
  },
  {
    id: 20,
    question:
      "次のa～dのうち、DBMSに備わる機能として、適切なものだけを全て挙げたものはどれか。\na. ウイルスチェック b. データ検索・更新 c. テーブルの正規化 d. 同時実行制御",
    options: ["b, c, d", "a, b, c", "a, c", "b, d"],
    answer: 3,
  },
  {
    id: 21,
    question:
      "以下の条件で、インターネットに接続されたサーバから5Mバイトのファイルをダウンロードするときに掛かる時間は何秒か。\n通信速度:100Mビット/秒 実効通信速度:通信速度の20%",
    options: ["0.5", "0.05", "2", "0.25"],
    answer: 2,
  },
  {
    id: 22,
    question:
      "ネットワークを介してコンピュータ間で通信を行うとき、通信路を流れるデータのエラー検出、再送制御、通信経路の選択などについて、双方が守るべき約束事を何というか。",
    options: ["プロトコル", "インタフェース", "ドメイン", "アドレス"],
    answer: 0,
  },
  {
    id: 23,
    question: "攻撃者が他人のPCにランサムウェアを感染させる狙いはどれか。",
    options: [
      "PC内のファイルを使用不能にし、解除と引換えに金銭を得る。",
      "PC内の個人情報をネットワーク経由で入手する。",
      "PCへの動作指示をネットワーク経由で送り、PCを不正に操作する。",
      "PCのキーボードで入力された文字列を、ネットワーク経由で入手する。",
    ],
    answer: 0,
  },
  {
    id: 24,
    question:
      "1年前に作成した情報セキュリティポリシについて、適切に運用されていることを確認するための監査を行った。この活動はPDCAサイクルのどれに該当するか。",
    options: ["A", "D", "P", "C"],
    answer: 3,
  },
  {
    id: 25,
    question:
      "システムの利用者を認証するための方式に関する記述のうち、適切なものはどれか。",
    options: [
      "画面に表示された表の中で、自分が覚えている位置に並んでいる数字や文字などをパスワードとして入力する方式を、マトリクス認証という。",
      "一度しか使えないパスワードを用いて認証する方式を、シングルサインオンという。",
      "一度の認証で、許可されている複数のサーバやアプリケーションなどを利用できる方式を、ワンタイムパスワードという。",
      "指紋や声紋など、身体的な特徴を利用して本人認証を行う方式を、チャレンジレスポンス認証という。",
    ],
    answer: 0,
  },
  {
    id: 26,
    question: "企業経営に携わる役職の一つであるCFOが責任をもつ対象はどれか。",
    options: ["技術", "財務", "情報", "人事"],
    answer: 1,
  },
  {
    id: 27,
    question: "OJTに該当する事例として、適切なものはどれか。",
    options: [
      "新任管理職のマネジメント能力向上のために、勉強会を行った。",
      "部下の企画立案能力向上のために、チームの販売計画の立案を命じた。",
      "転入者の庶務手続の理解を深めるために、具体的事例を用いて説明した。",
      "販売情報システムに関する営業担当者の理解を深めるために、説明会を実施した。",
    ],
    answer: 1,
  },
  {
    id: 28,
    question: "経営組織のうち、事業部制組織の説明はどれか。",
    options: [
      "商品企画、購買、製造、営業といった同じ職能を行う単位で、社内組織を分割する。",
      "製品や市場ごとに社内組織を分割し、利益責任単位として権限と目標が与えられる。",
      "二つの異なる組織体系に社員が所属することによって、必要に応じて業務に柔軟に対処する。",
      "社内組織を小集団に分け、全体を構成する一部の機能として相互作用的に活動させる。",
    ],
    answer: 1,
  },
  {
    id: 29,
    question:
      "レストランで年間400万円以上の利益を上げるには、1営業日当たり少なくとも何人の来店客が必要か。\n客一人あたり売上高:3000円 変動費:1000円 年間固定費:2000万円 営業日数:300日",
    options: ["40", "20", "27", "14"],
    answer: 0,
  },
  {
    id: 30,
    question:
      "POSシステムやSCMシステムにJANコードを採用するメリットとして、適切なものはどれか。",
    options: [
      "ICタグでの利用を前提に作成されたコードなので、ICタグの性能を生かしたシステムを構築することができる。",
      "企業間でのコードの重複がなく、コードの一意性が担保されているので、自社のシステムで多くの企業の商品を取り扱うことが容易である。",
      "商品を表すコードの長さを企業が任意に設定できるので、新商品の発売や既存商品の改廃への対応が容易である。",
      "画像を表現することが可能なので、商品画像と連動したシステムへの対応が可能となる。",
    ],
    answer: 1,
  },
  {
    id: 31,
    question: "デファクトスタンダードの意味として、最も適切なものはどれか。",
    options: [
      "工業や科学技術に関して、国際標準化機構が定めた規格",
      "特定の国や地域、企業などに限られた基準ではなく、世界中どこでも適用される規格",
      "特定の企業やグループなどが採用した仕様が広く使用されるようになり、事実上の業界標準になったもの",
      "工業製品に関して、日本工業規格として定めたもの",
    ],
    answer: 2,
  },
  {
    id: 32,
    question:
      "事業環境の分析などに用いられる3C分析の説明として、適切なものはどれか。",
    options: [
      "顧客、競合、自社の三つの観点から分析する。",
      "最新購買日、購買頻度、購買金額の三つの観点から分析する。",
      "総売上高の高い順に三つのグループに分類して分析する。",
      "時代、年齢、世代の三つの要因に分解して分析する。",
    ],
    answer: 0,
  },
  {
    id: 33,
    question:
      "インターネットショッピングのロングテール現象の説明として、適切なものはどれか。",
    options: [
      "商品を手にとって見ることができないので、店舗販売に比べて販売開始からヒット商品になるまでの時間が長く掛かるようになること",
      "売上高の大きな商品から得られる利益によって、売上高の小さな商品による損失をカバーすることができること",
      "ブログに書かれた評価などの影響によって、商品の発売直後から販売が好調で、時間が経過しても衰えないこと",
      "販売に必要なコストが少ないので、売上高の小さな商品を数多く取り扱うことによって利益を上げられること",
    ],
    answer: 3,
  },
  {
    id: 34,
    question:
      "業務の効率化を目指すために、SFAを導入するのに適した部門はどれか。",
    options: ["資材・購買", "営業", "経理・会計", "製造"],
    answer: 1,
  },
  {
    id: 35,
    question:
      "システムのテスト中に発見したバグを、原因別に集計して発生頻度の高い順に並べ、累積曲線を入れた図表はどれか。",
    options: ["ヒストグラム", "散布図", "特性要因図", "パレート図"],
    answer: 3,
  },
  {
    id: 36,
    question: "ソフトウェア保守に該当するものはどれか。",
    options: [
      "ソフトウェア受入れテストの結果、不具合があったので、発注者が開発者にプログラム修正を依頼した。",
      "システムテストで測定したレスポンスタイムが要件を満たさないので、ソフトウェアのチューニングを実施した。",
      "本番システムで稼働しているソフトウェアに不具合が報告されたので、プログラムを修正した。",
      "プログラムの単体テストで機能不足を発見したので、プログラムに機能を追加した。",
    ],
    answer: 2,
  },
  {
    id: 37,
    question:
      "社内で開発したソフトウェアの本番環境への導入に関する記述のうち、最も適切なものはどれか。",
    options: [
      "ソフトウェア導入はシステム部門だけで実施する作業なので、作業結果を文書化して利用部門に伝える必要はない。",
      "ソフトウェア導入に当たっては、実施者、責任者などの実施体制を明確にしておく必要がある。",
      "ソフトウェア導入は開発作業に比べて短期間に実施できるので、導入手順書を作成する必要はない。",
      "開発したソフトウェアの規模によらず必ず導入後のシステム監査を行い、監査報告書を作成する必要がある。",
    ],
    answer: 1,
  },
  {
    id: 38,
    question:
      "ソフトウェアのテストで使用するブラックボックステストにおけるテストケースの作り方として、適切なものはどれか。",
    options: [
      "全ての命令が少なくとも1回は実行されるようにテストデータを選ぶ。",
      "正常ケースやエラーケースなど、起こり得る事象を幾つかのグループに分けて、各グループが1回は実行されるようにテストデータを選ぶ。",
      "全ての分岐条件の組合せが実行されるようにテストデータを選ぶ。",
      "全ての分岐が少なくとも1回は実行されるようにテストデータを選ぶ。",
    ],
    answer: 1,
  },
  {
    id: 39,
    question:
      "システム開発における設計手順として、求められる要件を明確にしていく順に並べたものはどれか。",
    options: [
      "システム要件定義、業務要件の定義、ソフトウェア要件定義",
      "業務要件の定義、ソフトウェア要件定義、システム要件定義",
      "業務要件の定義、システム要件定義、ソフトウェア要件定義",
      "システム要件定義、ソフトウェア要件定義、業務要件の定義",
    ],
    answer: 2,
  },
  {
    id: 40,
    question:
      "ソフトウェア開発プロセスにおける結合テストの実施内容として、適切なものはどれか。",
    options: [
      "PCと周辺装置をつなぐケーブルの差込口の形状を確認し、ケーブルが無理なく差し込めることをテストする。",
      "LANケーブルで複数のPCを接続し、ファイルの共有ができることをテストする。",
      "二つの単体テスト済のプログラムを組み合わせ、プログラム間のインタフェースが仕様どおりに作成され、正常に連動することをテストする。",
      "インターネットサービスプロパイダと契約した後、ブラウザでWebサイトが閲覧できることをテストする。",
    ],
    answer: 2,
  },
  {
    id: 41,
    question:
      "共通フレーム(Software Life cycle Process)で定義されている内容として、最も適切なものはどれか。",
    options: [
      "法律に基づいて制定された情報処理用語やソフトウェア製品の品質や評価項目",
      "ソフトウェア開発とその取引の適正化に向けて、基本となる作業項目を定義し標準化したもの",
      "ソフトウェア開発のプロジェクト管理において必要な知識体系",
      "ソフトウェア開発の規模、工数、コストに関する見積手法",
    ],
    answer: 1,
  },
  {
    id: 42,
    question:
      "システム開発の初期の段階で、ユーザと開発者との仕様の認識の違いなどを確認するために試作するシステム開発モデルはどれか。",
    options: [
      "共通フレーム",
      "プロトタイピング",
      "オブジェクト指向",
      "ウォータフォール",
    ],
    answer: 1,
  },
  {
    id: 43,
    question:
      "20本のプログラムを作成する。1本につき1日、コストが4万円と見積もり。10日間で8本作成し、累積コストは36万円。このままの生産性で進めると、見積りに対する超過コストは最終的に何万円になるか。",
    options: ["4", "6", "18", "10"],
    answer: 3,
  },
  {
    id: 44,
    question: "PMBOKについて説明したものはどれか。",
    options: [
      "ソフトウェアエンジニアリングに関する理論や方法論、ノウハウ、そのほかの各種知識を体系化したものである。",
      "プロジェクトマネジメントの知識を体系化したものである。",
      "システム開発を行う組織がプロセス改善を行うためのガイドラインとなるものである。",
      "組織全体のプロジェクトマネジメントの能力と品質を向上し、個々のプロジェクトを支援することを目的に設置される専門部署である。",
    ],
    answer: 1,
  },
  {
    id: 45,
    question:
      "プロジェクトマネジメントにおいてWBSを作成する目的として、最も適切なものはどれか。",
    options: [
      "品質検証のための基準を明確にする。",
      "プロジェクトの目的を周知する。",
      "成果物とそれを作成するための作業を明確にする。",
      "進捗管理の作業効率を向上する。",
    ],
    answer: 2,
  },
  {
    id: 46,
    question:
      "企業におけるITガバナンスを構築し、推進する責任者として、適切な者は誰か。",
    options: ["株主", "従業員", "経営者", "情報システム部員"],
    answer: 2,
  },
  {
    id: 47,
    question:
      "プロジェクトが発足したときに、プロジェクトマネージャがプロジェクト運営を行うために作成するものはどれか。",
    options: [
      "提案依頼書",
      "プロジェクト実施報告書",
      "プロジェクトマネジメント計画書",
      "要件定義書",
    ],
    answer: 2,
  },
  {
    id: 48,
    question:
      "あるシステム開発において、外部のベンダに委託した。毎週の定例会議で、進捗と品質の状況、及びそれらに影響する問題があれば、その対策内容を全て報告することを条件とした。ベンダが契約条件に従っていることを確認するための活動として、適切なものはどれか。",
    options: [
      "ベンダ側の作業で発生した進捗と品質に影響する問題とその対策内容は、納品時の報告で確認する。",
      "ベンダ側の作業について、進捗と品質の状況をプログラム作成などの各工程の完了時に報告を求め、その作業結果を確認する。",
      "ベンダ側の作業について、進捗と品質の状況及び発生した問題の全ての対策内容を、定例会議の報告で確認する。",
      "ベンダ側の作業で進捗と品質に影響する問題が発生し、対策が完了していないものについては、定例会議での報告を求めて内容を確認する。",
    ],
    answer: 2,
  },
  {
    id: 49,
    question:
      "プロジェクトに参加するメンバの適切な配置を検討するために明確にする必要があるものはどれか。",
    options: [
      "割り当てる役割と責任",
      "成果物の受入基準",
      "作業進捗の報告方法",
      "コスト見積りの方法",
    ],
    answer: 0,
  },
];

/* ===== コンポーネント ===== */
const QuizApp: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [wrongQuestions, setWrongQuestions] = useState<Question[]>([]);
  const [mode, setMode] = useState<"menu" | "practice" | "review">("menu");
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);

  const questions = mode === "review" ? wrongQuestions : allQuestions;
  const q = questions[currentQuestion];

  const handleSubmit = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === q.answer;

    if (!isCorrect && mode === "practice") {
      if (!wrongQuestions.some((w: Question) => w.id === q.id)) {
        setWrongQuestions([...wrongQuestions, q]);
      }
    }

    if (isCorrect) setScore((s: number) => s + 1);
    setAnswered((a: number) => a + 1);
    setShowResult(true);
  };

  const handleNext = () => {
    setCurrentQuestion((c: number) => c + 1);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((c: number) => c - 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const restart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswered(0);
  };

  const backToMenu = () => {
    setMode("menu");
    restart();
  };

  const isFinished = answered === questions.length;

  /* ===== メニュー画面 ===== */
  if (mode === "menu") {
    return (
      <div className={styles.resultContainer}>
        <div className={styles.resultCard}>
          <BookOpen size={48} className={styles.resultIcon} />
          <h2>情報システム概論試験練習サイト</h2>
          <p>練習モードを選択してください</p>
          <div className={styles.resultButtons}>
            <button
              onClick={() => {
                setMode("practice");
                restart();
              }}
              className={styles.submitButton}
            >
              全問題から練習
            </button>
            {wrongQuestions.length > 0 && (
              <button
                onClick={() => {
                  setMode("review");
                  restart();
                }}
                className={styles.reviewButton}
              >
                間違えた問題だけ ({wrongQuestions.length}問)
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* ===== 結果画面 ===== */
  if (isFinished) {
    return (
      <div className={styles.resultContainer}>
        <div className={styles.resultCard}>
          <Award size={48} className={styles.resultIcon} />
          <h2>結果</h2>
          <p>
            {answered}問中 {score}問 正解
          </p>
          <div className={styles.resultButtons}>
            <button onClick={backToMenu} className={styles.menuButton}>
              メニューに戻る
            </button>
            <button onClick={restart} className={styles.tryAgainButton}>
              もう一度
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ===== 問題画面 ===== */
  return (
    <div className={styles.container}>
      <div className={styles.quizCard}>
        <div className={styles.header}>
          <h1>
            <BookOpen size={18} /> 試験練習
          </h1>
          <span>
            {currentQuestion + 1} / {questions.length}
          </span>
        </div>

        <p className={styles.question}>{q.question}</p>

        <div className={styles.optionsContainer}>
          {q.options.map((opt: string, i: number) => {
            const isCorrect = showResult && i === q.answer;
            const isIncorrect =
              showResult && selectedAnswer === i && i !== q.answer;
            const isSelected = selectedAnswer === i;

            return (
              <button
                key={i}
                onClick={() => setSelectedAnswer(i)}
                disabled={showResult}
                className={`${styles.optionButton} ${
                  isCorrect
                    ? styles.correct
                    : isIncorrect
                    ? styles.incorrect
                    : isSelected
                    ? styles.selected
                    : ""
                }`}
              >
                <div
                  className={`${styles.radioButton} ${
                    isCorrect
                      ? styles.correct
                      : isIncorrect
                      ? styles.incorrect
                      : isSelected
                      ? styles.selected
                      : ""
                  }`}
                >
                  {selectedAnswer === i && (
                    <div
                      className={`${styles.radioButtonInner} ${
                        showResult ? styles.result : ""
                      }`}
                    ></div>
                  )}
                  {showResult && i === q.answer && (
                    <div
                      className={`${styles.radioButtonInner} ${styles.result}`}
                    ></div>
                  )}
                </div>
                <span className={styles.optionText}>{opt}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.controls}>
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className={styles.previousButton}
          >
            <ChevronLeft size={18} /> 前へ
          </button>

          <button onClick={backToMenu} className={styles.restartButton}>
            メニューに戻る
          </button>

          {!showResult ? (
            <button onClick={handleSubmit} className={styles.submitButton}>
              回答
            </button>
          ) : (
            <button onClick={handleNext} className={styles.nextButton}>
              次へ
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizApp;
