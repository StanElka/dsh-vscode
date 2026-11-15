/** 从实际加载的 ACP 包读取运行时版本；不使用构建机或用户设置中的版本。 */
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
export const ACP_RUNTIME_VERSION = require('@deepseek-ai/dsh-acp/package.json').version;

/**
 * 此接入点只随已验收的内核接口发布；支持哪些版本以包声明为准。
 *
 * 声明写成枚举（`0.2.2-rc.1 || 0.2.2-rc.3`）而不是范围：每个候选内核都要单独完成发行验收，
 * 新版本必须显式加进声明，不能因为落在某个 `^` 范围里就自动成为支持版本。
 */
export const ACP_SUPPORTED_RANGE =
  require('../../package.json').peerDependencies['@deepseek-ai/dsh-acp'];

/** 声明里的精确版本，顺序与声明一致；用于错误提示和与内核能力的逐版本判定。 */
export const ACP_SUPPORTED_VERSIONS = ACP_SUPPORTED_RANGE.split('||')
  .map((part) => part.trim())
  .filter(Boolean);

/**
 * 该 ACP 运行时是否属于已验收集合。
 *
 * 按版本判定的能力（直接文本生成、原生图片）都经过这里，未知版本一律不给启用：
 * 宁可明确退回不支持，也不在内核接口变化后继续按旧假设执行。
 */
export function acpVersionSupported(version) {
  return typeof version === 'string' && ACP_SUPPORTED_VERSIONS.includes(version);
}
