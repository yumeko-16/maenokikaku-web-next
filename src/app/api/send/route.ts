import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { COMPANY_INFO } from '@/constants/companyInfo';

const resend = new Resend(process.env.RESEND_API_KEY);

// --- バリデーション ---
const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const errorResponse = (msg: string, status = 400) =>
  NextResponse.json({ ok: false, error: msg }, { status });

// --- メールテンプレート ---
// 管理者通知メール
const adminMailText = (
  name: string,
  email: string,
  tel: string,
  message: string,
) =>
  `
${COMPANY_INFO.name}サイトより新しいお問い合わせがあります。

----------------------------------------
■ 会社名／寺院名
${name}

■ メールアドレス
${email}

■ 電話番号
${tel || '未入力'}

■ お問い合わせ内容
${message}
----------------------------------------

※ このメールはお問い合わせフォームから自動送信されています。
`.trim();

// お客様自動返信
const userMailText = (name: string, message: string) =>
  `
${name} 様

このたびは${COMPANY_INFO.name}サイトのお問い合わせフォームよりご連絡いただき、
誠にありがとうございます。

以下の内容で受け付けいたしました。

-----------------------------
【お問い合わせ内容】
${message}
-----------------------------

担当者より追ってご連絡いたします。
今しばらくお待ちください。

※担当者からのご連絡は「${COMPANY_INFO.email}」から届きます。
　受信設定等で受け取れるようご確認ください。

-----------------------------------
${COMPANY_INFO.name}
mail: ${COMPANY_INFO.email}
-----------------------------------
`.trim();

export async function POST(req: Request) {
  try {
    const { name, email, tel = '', message } = await req.json();

    // --- バリデーション ---
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return errorResponse('必須項目が未入力です');
    }

    if (!isValidEmail(email)) {
      return errorResponse('メールアドレスの形式が正しくありません');
    }

    const fromEmail = 'info@maenokikaku.co.jp';
    const mainAdminEmail = COMPANY_INFO.email;
    const bccAdminEmail = 'tomohiro.maeno.dev@gmail.com';

    // --- 管理者へ ---
    await resend.emails.send({
      from: fromEmail,
      to: mainAdminEmail,
      bcc: bccAdminEmail,
      subject: `【${COMPANY_INFO.name}】お問い合わせがありました`,
      text: adminMailText(name, email, tel, message),
    });

    // --- お客様へ自動返信 ---
    await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: `【${COMPANY_INFO.name}】お問い合わせありがとうございます`,
      text: userMailText(name, message),
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (e) {
    console.error(e);
    return errorResponse('メール送信中にエラーが発生しました', 500);
  }
}
