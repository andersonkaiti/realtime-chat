interface ILambdaErrorResponse {
  statusCode: string
  message: unknown
}

export function lambdaErrorResponse({
  statusCode,
  message,
}: ILambdaErrorResponse) {
  return {
    statusCode,
    body: JSON.stringify(message),
  }
}
