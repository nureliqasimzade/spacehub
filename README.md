# SpaceHub

Kosmik missiyaların, astronavtların və peyklərin idarə olunduğu platforma. Next.js 8-ci günün ev tapşırığıdır.

Bütün məlumatlar simulyasiyadır və `lib` qovluğundakı fayllardan götürülür.

## Quraşdırma

```bash
npm install
```

## İşə salma

```bash
npm run build
npm run start
```

Sonra brauzerdə http://localhost:3000 açın.

Kod yazmaq üçün: `npm run dev`

## Səhifələr

| URL | Məzmun |
| --- | --- |
| `/` | Ana səhifə, 4 streaming bölmə |
| `/missions` | 12 missiya, axtarış, filtr, sıralama |
| `/missions/[id]` | Missiyanın məlumatı |
| `/astronauts` | Astronavtlar |
| `/satellites` | Peyklər |
| `/dashboard` | Mission Control, 3 slot |
| `/dashboard/telemetry` | Telemetriya |
| `/about` | Layihə haqqında |

## Test addımları

Testləri `npm run build` və `npm run start` ilə edin.

1. **Streaming:** `/` səhifəsini refresh edin. Bölmələr 2, 3, 4 və 6 saniyədən sonra ayrı-ayrı gəlir.
2. **Soft navigation:** `/dashboard` açın, slotlar yüklənəndən sonra Telemetry linkinə basın. Yalnız statistics slotu dəyişir. Missions və crew slotlarında "Slot loaded at" vaxtı eyni qalır.
3. **Hard navigation:** `/dashboard/telemetry` səhifəsində refresh edin. Missions və crew slotlarında `default.tsx` görünür.
4. **Geri qayıtma:** Overview linkinə basın. Slotlar normal vəziyyətə qayıdır.
5. **Slot xətası:** `/dashboard` səhifəsində "Crew error" düyməsinə basın. Yalnız crew slotu xəta göstərir. "No error" düyməsi xətanı silir.
6. **Cache:** `/dashboard` səhifəsini refresh edin. Telemetry vaxtı dəyişir, Mission catalog vaxtı eyni qalır. "Refresh mission cache" düyməsinə basanda Mission catalog vaxtı da dəyişir.
7. **Not found:** `/missions/999` açın.
