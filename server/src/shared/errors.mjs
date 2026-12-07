export class HttpError extends Error {
  constructor(status, code, message, fields = {}) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

export function validationError(fields) {
  return new HttpError(400, 'VALIDATION_ERROR', 'Correct the highlighted fields.', fields);
}

export function notFound(_req, _res, next) {
  next(new HttpError(404, 'NOT_FOUND', 'Resource not found.'));
}

export function errorHandler(error, _req, res, next) {
  if (res.headersSent) return next(error);

  let publicError;
  if (error instanceof HttpError) {
    publicError = error;
  } else if (error?.type === 'entity.parse.failed') {
    publicError = validationError({ body: 'Send valid JSON.' });
  } else if (error?.type === 'entity.too.large') {
    publicError = validationError({ body: 'Use a smaller JSON body.' });
  } else {
    publicError = new HttpError(
      500,
      'INTERNAL_ERROR',
      'The request could not be completed. Try again.',
    );
  }

  return res.status(publicError.status).json({
    error: {
      code: publicError.code,
      message: publicError.message,
      fields: publicError.fields,
      ...(publicError.code === 'APPLICATION_EXISTS' && typeof publicError.applicationId === 'string'
        ? { applicationId: publicError.applicationId }
        : {}),
    },
  });
}
