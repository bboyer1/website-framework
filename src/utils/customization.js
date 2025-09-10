export class FrameworkCustomizer {
  constructor(framework) {
    this.framework = framework;
  }

  setAgentInfo(agentData) {
    this.framework.updateConfig({
      agent: agentData
    });
  }

  setCompanyInfo(companyData) {
    this.framework.updateConfig({
      company: companyData
    });
  }

  setBranding(brandingData) {
    this.framework.updateConfig({
      branding: brandingData
    });
  }

  setSocialLinks(socialData) {
    this.framework.updateConfig({
      social: socialData
    });
  }

  toggleFeature(featureName, enabled) {
    this.framework.updateConfig({
      features: {
        [featureName]: enabled
      }
    });
  }

  setCustomColors(colors) {
    this.framework.updateConfig({
      branding: {
        ...this.framework.config.branding,
        ...colors
      }
    });
  }

  setCustomFont(fontFamily) {
    this.framework.updateConfig({
      branding: {
        ...this.framework.config.branding,
        fontFamily
      }
    });
  }

  exportConfig() {
    return JSON.stringify(this.framework.getConfig(), null, 2);
  }

  importConfig(configString) {
    try {
      const config = JSON.parse(configString);
      this.framework.updateConfig(config);
      return true;
    } catch (error) {
      console.error('Invalid config format:', error);
      return false;
    }
  }

  generateConfigFile(filename = 'agent-config.js') {
    const config = this.framework.getConfig();
    const configString = `export const agentConfig = ${JSON.stringify(config, null, 2)};`;
    
    const blob = new Blob([configString], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}