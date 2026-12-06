import { type FormEvent, useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { PortalShell } from "@/components/electrician/PortalShell";
import { ELECTRICIAN_CITIES, SKILL_LABELS } from "@/domains/auth/types";
import { SKILL_SLUGS, type SkillSlug } from "@/domains/types";
import { useAuth } from "@/lib/auth";
import {
  fetchElectricianAreas,
  fetchElectricianSkills,
  replaceAreas,
  replaceSkills,
  updateOwnElectricianProfile,
} from "@/services/electricianService";

const AREA_OPTIONS = ["Kanpur", "Shuklaganj", "Unnao", "Gangaghat"] as const;

export default function ElectricianProfile() {
  const { electrician, refresh } = useAuth();
  const [displayName, setDisplayName] = useState(electrician?.display_name ?? "");
  const [phone, setPhone] = useState(electrician?.phone ?? "");
  const [city, setCity] = useState(electrician?.city ?? "Kanpur");
  const [locality, setLocality] = useState(electrician?.locality ?? "");
  const [radius, setRadius] = useState(Number(electrician?.service_radius_km ?? 8));
  const [experience, setExperience] = useState(String(electrician?.years_experience ?? ""));
  const [skills, setSkills] = useState<SkillSlug[]>([]);
  const [areas, setAreas] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!electrician) return;
    fetchElectricianSkills(electrician.id).then((rows) =>
      setSkills(rows.filter((slug): slug is SkillSlug => SKILL_SLUGS.includes(slug as SkillSlug))),
    );
    fetchElectricianAreas(electrician.id).then(setAreas);
  }, [electrician]);

  function toggle<T extends string>(list: T[], value: T, setList: (next: T[]) => void) {
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!electrician) return;
    setError("");
    setInfo("");
    setBusy(true);
    try {
      await updateOwnElectricianProfile(electrician.id, {
        display_name: displayName.trim(),
        phone: phone.trim(),
        city,
        locality: locality.trim(),
        service_radius_km: radius,
        years_experience: experience ? Number(experience) : null,
      });
      await replaceSkills(electrician.id, skills);
      await replaceAreas(electrician.id, areas);
      await refresh();
      setInfo("Profile save ho gaya. Verification status aap change nahi kar sakte.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save fail.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <PortalShell title="Electrician profile">
      <h1 className="font-display text-3xl font-extrabold">Profile</h1>
      <p className="mt-2 text-sm text-navy-600">
        Status: {electrician?.verification_status} · {electrician?.active ? "active" : "inactive"}
      </p>
      <form onSubmit={onSubmit} className="mt-6 space-y-4 rounded-2xl border border-navy-100 bg-white p-5">
        <label className="block">
          <span className="field-label">Display name</span>
          <input className="field-input" value={displayName} onChange={(e) => setDisplayName(e.target.value)} required />
        </label>
        <label className="block">
          <span className="field-label">Phone</span>
          <input
            className="field-input"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
          />
        </label>
        <fieldset>
          <legend className="field-label">City</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {ELECTRICIAN_CITIES.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setCity(option)}
                className={`rounded-full px-3 py-2 text-sm font-semibold ${
                  city === option ? "bg-yellow text-navy-950" : "border border-navy-200"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="block">
          <span className="field-label">Locality</span>
          <input className="field-input" value={locality} onChange={(e) => setLocality(e.target.value)} />
        </label>
        <label className="block">
          <span className="field-label">Radius (km)</span>
          <input
            className="field-input"
            type="number"
            min={2}
            max={25}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
          />
        </label>
        <label className="block">
          <span className="field-label">Years experience</span>
          <input
            className="field-input"
            type="number"
            min={0}
            step={0.5}
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
          />
        </label>
        <fieldset>
          <legend className="field-label">Skills</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {SKILL_SLUGS.map((slug) => (
              <button
                key={slug}
                type="button"
                onClick={() => toggle(skills, slug, setSkills)}
                className={`rounded-full px-3 py-2 text-sm font-semibold ${
                  skills.includes(slug) ? "bg-navy-950 text-white" : "border border-navy-200"
                }`}
              >
                {SKILL_LABELS[slug]}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="field-label">Areas</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {AREA_OPTIONS.map((area) => (
              <button
                key={area}
                type="button"
                onClick={() => toggle(areas, area, setAreas)}
                className={`rounded-full px-3 py-2 text-sm font-semibold ${
                  areas.includes(area) ? "bg-navy-950 text-white" : "border border-navy-200"
                }`}
              >
                {area}
              </button>
            ))}
          </div>
        </fieldset>
        {error ? <p className="text-sm font-medium text-red-600">{error}</p> : null}
        {info ? <p className="text-sm font-medium text-navy-700">{info}</p> : null}
        <button
          type="submit"
          disabled={busy}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-yellow font-semibold text-navy-950 disabled:opacity-60"
        >
          Save
        </button>
      </form>
      <p className="mt-6 text-sm">
        <Link to="/electrician" className="font-semibold text-navy-800">
          Dashboard
        </Link>
      </p>
    </PortalShell>
  );
}
