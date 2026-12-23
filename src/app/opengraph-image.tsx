import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} - ${siteConfig.description}`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "58px 68px",
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(125deg, #020506 0%, #062429 58%, #004D4D 100%)",
          color: "#E8FFFB",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: "470px",
            height: "470px",
            right: "-115px",
            top: "-195px",
            border: "2px solid rgba(52,220,199,0.15)",
            borderRadius: "50%",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "340px",
            height: "340px",
            right: "-48px",
            top: "-130px",
            border: "2px solid rgba(52,220,199,0.12)",
            borderRadius: "50%",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "17px",
            position: "relative",
          }}
        >
          <div
            style={{
              width: "54px",
              height: "54px",
              borderRadius: "15px",
              border: "2px solid #34DCC7",
              background: "#004D4D",
              color: "#E8FFFB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "31px",
              fontWeight: 800,
            }}
          >
          <div
            style={{
              width: "14px",
              height: "25px",
              borderRight: "4px solid #E8FFFB",
              borderBottom: "4px solid #E8FFFB",
              transform: "rotate(45deg) translate(-2px, -2px)",
              marginTop: "-5px",
            }}
          />
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "4px",
            }}
          >
            <div
              style={{
                fontSize: "19px",
                fontWeight: 800,
                letterSpacing: "1.5px",
              }}
            >
              {siteConfig.shortName}
            </div>
            <div
              style={{
                fontSize: "14px",
                color: "#A6F4EA",
                letterSpacing: "2px",
              }}
            >
              {siteConfig.tagline.toUpperCase()}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "35px",
            position: "relative",
            flex: 1,
            paddingTop: "34px",
            paddingBottom: "30px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "650px",
              gap: "19px",
            }}
          >
            <div
              style={{
                color: "#34DCC7",
                fontSize: "16px",
                fontWeight: 700,
                letterSpacing: "3px",
              }}
            >
              DIGITAL RIGHTS & BRAND PROTECTION
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: "58px",
                lineHeight: 1.12,
                fontWeight: 800,
                letterSpacing: "-2px",
              }}
            >
              <div>Protect Your</div>
              <div style={{ color: "#34DCC7" }}>Content.</div>
              <div>Defend Your</div>
              <div style={{ color: "#34DCC7" }}>
                Digital Identity.
              </div>
            </div>

            <div
              style={{
                width: "105px",
                height: "5px",
                borderRadius: "5px",
                background: "#34DCC7",
                display: "flex",
              }}
            />
          </div>

          <div
            style={{
              width: "340px",
              display: "flex",
              flexDirection: "column",
              gap: "15px",
              padding: "24px",
              borderRadius: "19px",
              border: "1px solid rgba(166,244,234,0.25)",
              background: "rgba(2,5,6,0.48)",
            }}
          >
            <div
              style={{
                color: "#A6F4EA",
                fontSize: "14px",
                fontWeight: 700,
                letterSpacing: "2px",
                marginBottom: "5px",
              }}
            >
              OUR SERVICES
            </div>

            {[
              ["01", "DMCA Takedowns"],
              ["02", "Online Reputation"],
              ["03", "E-commerce Protection"],
            ].map(([number, label]) => (
              <div
                key={number}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "13px",
                  padding: "15px 0",
                  borderBottom:
                    "1px solid rgba(166,244,234,0.16)",
                }}
              >
                <div
                  style={{
                    color: "#34DCC7",
                    fontSize: "16px",
                    fontWeight: 800,
                  }}
                >
                  {number}
                </div>
                <div
                  style={{
                    color: "#E8FFFB",
                    fontSize: "17px",
                    fontWeight: 600,
                  }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(166,244,234,0.25)",
            paddingTop: "20px",
            position: "relative",
            color: "#A6F4EA",
            fontSize: "17px",
          }}
        >
          <div>Digital Protection. Evidence-First Support.</div>
          <div>{new URL(siteConfig.siteUrl).host}</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
