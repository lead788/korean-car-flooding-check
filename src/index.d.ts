export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface CheckCarFloodingInput {
	/** 조회 종류입니다. `1`: 차대번호, `2`: 차량번호. 다른 값이면 조회 전에 실패합니다. */
	type?: string;
	/** `type=1`이면 차대번호 17자리(예: `KMHD341CBNU123456`), `type=2`이면 차량번호(예: `12가3456`)입니다. 값을 고치지 않고 그대로 조회하므로 앞뒤 공백·하이픈 없이 보냅니다. 차대번호는 공백을 포함해 정확히 17자여야 합니다. */
	value?: string;
}
/** 침수차 여부 조회 */
export function checkCarFlooding(input: CheckCarFloodingInput, options?: ApickOptions): Promise<ApickResponse>;

export interface CheckCarScrapInput {
	/** 조회 종류입니다. `1`: 차대번호, `2`: 차량번호. 다른 값이면 조회 전에 실패합니다. */
	type?: string;
	/** `type=1`이면 차대번호 17자리(예: `KMHD341CBNU123456`), `type=2`이면 차량번호(예: `12가3456`)입니다. 값을 고치지 않고 그대로 조회하므로 앞뒤 공백·하이픈 없이 보냅니다. 차대번호는 공백을 포함해 정확히 17자여야 합니다. */
	value?: string;
}
/** 폐차·사고 처리 여부 조회 */
export function checkCarScrap(input: CheckCarScrapInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	checkCarFlooding(input: CheckCarFloodingInput, options?: ApickOptions): Promise<ApickResponse>;
	checkCarScrap(input: CheckCarScrapInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof checkCarFlooding;
export default main;
