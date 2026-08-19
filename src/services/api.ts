import { Project, PlatformType } from '../types';

export async function checkServerHealth() {
  try {
    const res = await fetch('/api/health');
    return await res.json();
  } catch (err) {
    return { status: 'error', hasApiKey: false };
  }
}

export async function generateAppWithAI(
  prompt: string,
  platformType: PlatformType = 'hybrid',
  existingProject?: Partial<Project>
) {
  try {
    const res = await fetch('/api/generate-app', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, platformType, existingProject }),
    });

    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      throw new Error(errJson.error || `HTTP ${res.status}: Failed to generate app`);
    }

    const data = await res.json();
    // Return data if it has title & previewHtml, or if wrapped in project
    if (data.project) {
      return data.project;
    }
    if (data.title && data.previewHtml) {
      return data;
    }
    return data;
  } catch (err) {
    console.error('API generateApp error:', err);
    throw err;
  }
}

export async function askCalyAssistant(query: string, projectContext?: any) {
  try {
    const res = await fetch('/api/caly-assist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query,
        message: query,
        projectContext,
      }),
    });

    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      throw new Error(errJson.error || `HTTP ${res.status}`);
    }

    const data = await res.json();
    return data.answer || data.response || 'I am ready to assist with your build in Nino.';
  } catch (err) {
    console.warn('API Caly network fallback:', err);
    // Intelligent local fallback response
    const q = query.toLowerCase();
    if (q.includes('publish') || q.includes('deploy')) {
      return 'To publish your app, go to Page 6 (Publishing). You can deploy a live web link, push to Apple & Google stores, or download installers.';
    }
    if (q.includes('sell') || q.includes('monetize') || q.includes('price')) {
      return 'You can monetize your application by listing it on the Nino Marketplace or transferring it directly to a client email. Payouts arrive in your Deposit balance.';
    }
    if (q.includes('build') || q.includes('create') || q.includes('make')) {
      return `I am configuring your build request: "${query}". You can test and refine the interactive code in the Builder workspace.`;
    }
    return `I am Caly! I've processed "${query}". Let me know if you need help with branding, 3D previewing, or live deployments.`;
  }
}

export async function generateLogoWithAI(brandName: string, prompt?: string, style: string = 'modern') {
  try {
    const res = await fetch('/api/generate-logo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ brandName, prompt, style }),
    });
    const data = await res.json();
    if (data.svg) {
      return data.svg;
    }
    return null;
  } catch (err) {
    console.error('API generateLogo error:', err);
    return null;
  }
}
