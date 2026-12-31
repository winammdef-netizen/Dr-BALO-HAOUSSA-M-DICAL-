import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';
import { BRAND } from '../constants/brand';
import type { CertificateRecord } from '../types/models';

async function loadImageAsDataUrl(url: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('image_load_failed'));
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export function computeMention(scoreOutOf20: number): CertificateRecord['mention'] {
  if (scoreOutOf20 >= 19) return 'Excellent';
  if (scoreOutOf20 >= 17) return 'Très bien';
  return 'Bien';
}

export function generateVerificationCode(): string {
  const year = new Date().getFullYear();
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  const bytes = new Uint8Array(6);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 6; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  }
  for (let i = 0; i < 6; i += 1) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return `DRB-${year}-${suffix}`;
}

export async function downloadCertificatePdf(cert: CertificateRecord): Promise<void> {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const W = doc.internal.pageSize.getWidth(); // 297
  const H = doc.internal.pageSize.getHeight(); // 210

  // Fond blanc pur et bordure médicale bleu marine + filet doré
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, W, H, 'F');

  doc.setDrawColor(11, 37, 89);
  doc.setLineWidth(3);
  doc.rect(10, 10, W - 20, H - 20);

  doc.setDrawColor(217, 155, 38);
  doc.setLineWidth(0.8);
  doc.rect(14, 14, W - 28, H - 28);

  // Bandeaux d'accent haut/bas
  doc.setFillColor(11, 37, 89);
  doc.rect(14, 14, W - 28, 12, 'F');
  doc.setFillColor(249, 115, 22);
  doc.rect(14, 26, W - 28, 2, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('DR BALO HAOUSSA MÉDICAL  ·  FORMATION LINGUISTIQUE MÉDICALE AU NIGER', W / 2, 22, {
    align: 'center',
  });

  // Logo officiel (sans déformation)
  const logoData = await loadImageAsDataUrl(BRAND.officialLogoUrl);
  if (logoData) {
    try {
      doc.addImage(logoData, 'JPEG', W / 2 - 16, 33, 32, 32, undefined, 'FAST');
    } catch {
      // ignore si format rejeté
    }
  }

  // Titre principal
  doc.setTextColor(11, 37, 89);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(28);
  doc.text('ATTESTATION DE RÉUSSITE', W / 2, 80, { align: 'center' });

  doc.setDrawColor(249, 115, 22);
  doc.setLineWidth(1.2);
  doc.line(W / 2 - 42, 85, W / 2 + 42, 85);

  // Nom complet de l'apprenant injecté dynamiquement (jamais le nom du fondateur)
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(13);
  doc.text('Décernée à :', W / 2, 99, { align: 'center' });

  doc.setTextColor(11, 37, 89);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.text(cert.learnerFullName || 'Apprenant DR BALO', W / 2, 112, { align: 'center' });

  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.text(
    'Pour avoir validé avec succès l’intégralité des 6 niveaux, des 48 leçons,',
    W / 2,
    125,
    { align: 'center' },
  );
  doc.text(
    'des simulations cliniques obligatoires et l’Examen Clinique Final en haoussa nigérien.',
    W / 2,
    132,
    { align: 'center' },
  );

  // Cartouche Score & Mention
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.5);
  doc.roundedRect(W / 2 - 75, 140, 150, 20, 3, 3, 'FD');

  doc.setTextColor(11, 37, 89);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.text(
    `Score obtenu : ${cert.scoreOutOf20}/20   ·   Mention : ${cert.mention}`,
    W / 2,
    152.5,
    { align: 'center' },
  );

  // Date & Numéro unique de vérification
  doc.setTextColor(71, 85, 105);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Date de réussite : ${cert.issuedAt}`, 28, 178);
  doc.text(`Code unique de vérification : ${cert.verificationCode}`, 28, 185);
  doc.setFontSize(8.5);
  doc.setTextColor(100, 116, 139);
  doc.text(
    'Distinction linguistique de la plateforme — ne remplace pas un diplôme d’État médical.',
    28,
    191,
  );

  // QR Code réel de vérification
  const qrPayload = JSON.stringify({
    plateforme: 'DR BALO HAOUSSA MEDICAL',
    code: cert.verificationCode,
    apprenant: cert.learnerFullName,
    score: `${cert.scoreOutOf20}/20`,
    date: cert.issuedAt,
  });
  try {
    const qrDataUrl = await QRCode.toDataURL(qrPayload, {
      margin: 1,
      width: 240,
      color: { dark: '#0B2559', light: '#FFFFFF' },
    });
    doc.addImage(qrDataUrl, 'PNG', W / 2 - 14, 165, 28, 28);
  } catch {
    // ignore si QR impossible
  }

  // Sceau & Signature officielle de la plateforme
  doc.setDrawColor(217, 155, 38);
  doc.setLineWidth(0.9);
  doc.circle(W - 58, 173, 12, 'S');
  doc.setTextColor(217, 155, 38);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.5);
  doc.text('SCEAU', W - 58, 171.5, { align: 'center' });
  doc.text('OFFICIEL', W - 58, 175.5, { align: 'center' });

  doc.setTextColor(11, 37, 89);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('Direction Pédagogique', W - 58, 189, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.text('DR BALO HAOUSSA MÉDICAL', W - 58, 193.5, { align: 'center' });

  const safeSlug = (cert.learnerFullName || 'apprenant')
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, '-');
  doc.save(`attestation-dr-balo-${safeSlug}-${cert.verificationCode}.pdf`);
}
