
# AZ-900 skills alignment

## Source of truth

This alignment uses Microsoft's official [AZ-900 study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900), whose skills outline is effective **20 July 2026**. Recheck the official guide before each content release because Microsoft can revise examination scope and weighting.

| Official domain | Current weighting |
|---|---:|
| Describe cloud concepts | 25–30% |
| Describe Azure architecture and services | 35–40% |
| Describe Azure management and governance | 30–35% |

The weights describe the official exam domains. They are not a measure of the proportion of lessons or the number of learner-provided objectives.

## Coverage crosswalk

| Official skill area | CloudBridge coverage | Coverage judgement |
|---|---|---|
| Cloud computing, consumption-based pricing, and cloud models | Cloud computing; consumption-based model; public, private, and hybrid models; multicloud as supplemental context; resource and pricing factors | Direct + supplemental |
| Cloud benefits and service types | High availability; scalability; reliability; predictability; shared responsibility; IaaS/PaaS/SaaS; new explicit Serverless computing lesson | Direct, with supplemental material |
| Azure regions, datacenters, availability zones, and resource hierarchy | Datacenters; regions; availability zones; region pairs; sovereign regions; resources; resource groups; subscriptions; management groups | Direct |
| Compute and application hosting | Virtual machines; VM sizing; scale sets; availability sets; Azure Virtual Desktop; containers; Azure Functions; App Service | Direct |
| Virtual networking and connectivity | VNets and subnets; endpoints; NSGs; user-defined routes; peering; VPN Gateway; ExpressRoute; DNS | Direct |
| Azure storage services, tiers, redundancy, and transfer tools | Storage accounts; Blob; Files; Queues, Disks, Tables; access tiers; redundancy; AzCopy; Storage Explorer; File Sync; Azure Migrate; Data Box | Direct |
| Identity and access | Microsoft Entra ID; Domain Services; SSO; MFA; passwordless; external identities; Conditional Access; RBAC | Direct |
| Security and governance | Zero Trust; defence in depth; encryption; Key Vault; Defender for Cloud; Policy; initiatives; resource locks; Purview; Service Trust Portal | Direct or supplemental depending on the specific detail |
| Cost management | Pricing Calculator; Cost Management; tags; reservations; savings plans; Spot pricing | Direct |
| Azure management and monitoring tools | Portal; Cloud Shell; CLI; PowerShell; Arc; ARM; templates and Bicep; Advisor; Service Health; Azure Monitor; Log Analytics; alerts; Application Insights | Direct |

## Explicit curriculum gaps addressed

The earlier curriculum gap register identified two topics that needed an explicit lesson rather than an assumed mention:

1. **Serverless computing** — added as **az900-serverless-computing** in the Cloud concepts module. Azure Functions was already present; the new lesson explains the serverless model itself.
2. **Azure Virtual Desktop** — added as **az900-azure-virtual-desktop** in the Azure services module.

The Azure Virtual Desktop lesson describes the current Azure Resource Manager-based service. It does not teach Azure Virtual Desktop (classic), which Microsoft states retired on 30 September 2026. See [What is Azure Virtual Desktop?](https://learn.microsoft.com/azure/virtual-desktop/overview).

The serverless lesson is supported by [Azure Functions overview](https://learn.microsoft.com/azure/azure-functions/functions-overview), which describes Azure Functions as a serverless solution.

## Official scope versus supplemental learning

The following subjects provide useful context or deeper learning but should not be presented as additional official AZ-900 objectives unless the current study guide explicitly includes them:

- Deeper Azure AI, Azure OpenAI, and machine-learning concepts.
- IoT Hub, IoT Central, and IoT Edge detail.
- Agentic AI patterns.
- Detailed encryption and key-management implementation.
- Broader sustainability and trust/compliance material.

These topics may remain in CloudBridge as enrichment. Their presence must not distort exam-domain weighting or imply that Microsoft requires the same depth for AZ-900.

## Learner-provided objectives are a separate source

CloudBridge also preserves 63 objectives from learner-provided study material. They are mapped to lessons using stable IDs and remain available in the application. This is a useful traceability layer, but it is not a substitute for the Microsoft skills outline.

The distinction is deliberate:

- **Microsoft study guide:** defines the current official examination scope.
- **Learner-provided objectives:** preserve the supplied learning requirements and their mapping to CloudBridge lessons.
- **Supplemental content:** adds context or depth without being mislabelled as official exam scope.

## Practice-exam weighting

Each of the five fixed practice exams contains 45 questions:

- 13 cloud-concepts questions: 28.9%.
- 18 architecture-and-services questions: 40.0%.
- 14 management-and-governance questions: 31.1%.

Those proportions sit within the official domain weighting bands. This checks exam composition only; it does not certify the factual accuracy of the question bank. See the [question-verification roadmap](QUESTION-VERIFICATION-ROADMAP.md).
