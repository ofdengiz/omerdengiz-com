/**
 * skills.ts: the source for the PortMatrix (patch-panel) component.
 *
 * Follows the TECHNICAL SKILLS block of the resume (revision 2026-12): same
 * groups, same order. A tool listed on one and not the other means the two
 * have drifted, so treat any edit here as an edit to the resume too.
 */

export interface SkillGroup {
  /** Row label in the patch panel. */
  name: string;
  /** Two-letter code stencilled on the row, drawing-style. */
  code: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    name: 'Systems',
    code: 'SY',
    items: [
      'Windows Server 2019/2022', 'Active Directory', 'Group Policy', 'DNS',
      'DHCP', 'Microsoft SQL Server', 'Hyper-V', 'VMware', 'Proxmox VE',
      'Veeam backup and restore', 'iSCSI SAN', 'RAID', 'Samba AD', 'LDAP',
      'Kerberos', 'SSSD', 'Ubuntu', 'RHEL',
    ],
  },
  {
    name: 'Networking & Security',
    code: 'NS',
    items: [
      'Cisco IOS', 'Routing and switching', 'OSPF', 'VLANs and IPv4 subnetting',
      'TCP/IP', 'OPNsense firewalls', 'NAT and access rules',
      'OpenVPN site-to-site', 'TLS and OpenSSL', 'IAM', 'Wireshark', 'tcpdump',
    ],
  },
  {
    name: 'Cloud',
    code: 'CL',
    items: [
      'AWS EC2', 'VPC', 'ALB', 'IAM', 'S3', 'RDS', 'Route 53', 'EKS', 'ECR',
      'Lambda', 'CloudFront', 'CloudWatch', 'Azure VMs', 'VNet', 'AKS',
      'Blob Storage', 'Entra ID',
    ],
  },
  {
    name: 'DevOps & IaC',
    code: 'DI',
    items: [
      'Terraform', 'CloudFormation', 'Ansible', 'Docker',
      'Kubernetes (kubeadm, EKS, Rancher)', 'Helm', 'Jenkins', 'Git', 'Maven',
      'CI/CD',
    ],
  },
  {
    name: 'Monitoring, ITSM & Scripting',
    code: 'MS',
    items: [
      'ServiceNow', 'Prometheus', 'Grafana', 'PowerShell', 'Bash', 'Python',
      'SQL', 'MySQL', 'nginx', 'Caddy', 'Tomcat',
    ],
  },
];
