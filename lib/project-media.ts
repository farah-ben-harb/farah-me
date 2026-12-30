const linkedInVideos = {
  football: { url: "https://www.linkedin.com/feed/update/urn:li:activity:7522972662667706368/", duration: "0:24" },
  incidents: { url: "https://www.linkedin.com/feed/update/urn:li:activity:7489980674485948416/", duration: "0:23" },
  azure: { url: "https://www.linkedin.com/feed/update/urn:li:activity:7474064218867224577/", duration: "0:38" },
  alif: { url: "https://www.linkedin.com/feed/update/urn:li:activity:7464338788245241856/", duration: "2:50" },
  openStack: { url: "https://www.linkedin.com/feed/update/urn:li:activity:7459562236429127680/", duration: "0:53" },
};

export const projectVideos: Partial<Record<string, { url: string; duration: string }>> = {
  "footballmatch-ai-platform-mlops": linkedInVideos.football,
  "devsecops-incident-platform": linkedInVideos.incidents,
  "gitops-delivery-platform": linkedInVideos.incidents,
  "openstack-heat-infrastructure": linkedInVideos.openStack,
  "k8s-cluster-automation": linkedInVideos.openStack,
  "kubernetes-anomaly-detection-openstack": linkedInVideos.alif,
  "flask-azure-devops-pipeline": linkedInVideos.azure,
  "alif-app": linkedInVideos.alif,
  "Alif.tn-App-k8s": linkedInVideos.alif,
};
