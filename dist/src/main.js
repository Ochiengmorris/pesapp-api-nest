"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const helmet_1 = __importDefault(require("helmet"));
const app_module_1 = require("./app.module");
const prisma_exception_filter_1 = require("./common/filters/prisma-exception.filter");
function flattenErrors(errors) {
    return errors.flatMap((e) => [
        ...Object.values(e.constraints ?? {}),
        ...flattenErrors(e.children ?? []),
    ]);
}
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const config = app.get(config_1.ConfigService);
    if (config.get('TRUST_PROXY') === 'true')
        app.set('trust proxy', 1);
    app.use((0, helmet_1.default)({ contentSecurityPolicy: false }));
    app.use((0, cookie_parser_1.default)());
    app.enableCors({ origin: true, credentials: true });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
        exceptionFactory: (errors) => new common_1.BadRequestException(flattenErrors(errors).join(', ')),
    }));
    app.useGlobalFilters(new prisma_exception_filter_1.PrismaExceptionFilter());
    app.enableShutdownHooks();
    if (config.get('NODE_ENV') !== 'production' ||
        config.get('ENABLE_DOCS') === 'true') {
        const doc = new swagger_1.DocumentBuilder()
            .setTitle('Pesapp API')
            .setVersion('1.0')
            .addBearerAuth()
            .build();
        swagger_1.SwaggerModule.setup('docs', app, swagger_1.SwaggerModule.createDocument(app, doc));
    }
    const port = config.get('PORT') ?? 8080;
    await app.listen(port);
    console.log(`Server running on http://localhost:${port}`);
}
bootstrap();
//# sourceMappingURL=main.js.map