import ae from 'flag-icons/flags/4x3/ae.svg';
import ar from 'flag-icons/flags/4x3/ar.svg';
import au from 'flag-icons/flags/4x3/au.svg';
import be from 'flag-icons/flags/4x3/be.svg';
import br from 'flag-icons/flags/4x3/br.svg';
import ca from 'flag-icons/flags/4x3/ca.svg';
import ch from 'flag-icons/flags/4x3/ch.svg';
import cl from 'flag-icons/flags/4x3/cl.svg';
import cn from 'flag-icons/flags/4x3/cn.svg';
import co from 'flag-icons/flags/4x3/co.svg';
import cu from 'flag-icons/flags/4x3/cu.svg';
import de from 'flag-icons/flags/4x3/de.svg';
import dk from 'flag-icons/flags/4x3/dk.svg';
import eg from 'flag-icons/flags/4x3/eg.svg';
import es from 'flag-icons/flags/4x3/es.svg';
import fi from 'flag-icons/flags/4x3/fi.svg';
import fr from 'flag-icons/flags/4x3/fr.svg';
import gb from 'flag-icons/flags/4x3/gb.svg';
import gr from 'flag-icons/flags/4x3/gr.svg';
import id from 'flag-icons/flags/4x3/id.svg';
import ie from 'flag-icons/flags/4x3/ie.svg';
import inFlag from 'flag-icons/flags/4x3/in.svg';
import it from 'flag-icons/flags/4x3/it.svg';
import jp from 'flag-icons/flags/4x3/jp.svg';
import ke from 'flag-icons/flags/4x3/ke.svg';
import kh from 'flag-icons/flags/4x3/kh.svg';
import kr from 'flag-icons/flags/4x3/kr.svg';
import kz from 'flag-icons/flags/4x3/kz.svg';
import lk from 'flag-icons/flags/4x3/lk.svg';
import ma from 'flag-icons/flags/4x3/ma.svg';
import mn from 'flag-icons/flags/4x3/mn.svg';
import mx from 'flag-icons/flags/4x3/mx.svg';
import my from 'flag-icons/flags/4x3/my.svg';
import ng from 'flag-icons/flags/4x3/ng.svg';
import nl from 'flag-icons/flags/4x3/nl.svg';
import no from 'flag-icons/flags/4x3/no.svg';
import nz from 'flag-icons/flags/4x3/nz.svg';
import pe from 'flag-icons/flags/4x3/pe.svg';
import ph from 'flag-icons/flags/4x3/ph.svg';
import pk from 'flag-icons/flags/4x3/pk.svg';
import pl from 'flag-icons/flags/4x3/pl.svg';
import pt from 'flag-icons/flags/4x3/pt.svg';
import sa from 'flag-icons/flags/4x3/sa.svg';
import se from 'flag-icons/flags/4x3/se.svg';
import sg from 'flag-icons/flags/4x3/sg.svg';
import th from 'flag-icons/flags/4x3/th.svg';
import tr from 'flag-icons/flags/4x3/tr.svg';
import ua from 'flag-icons/flags/4x3/ua.svg';
import us from 'flag-icons/flags/4x3/us.svg';
import vn from 'flag-icons/flags/4x3/vn.svg';
import za from 'flag-icons/flags/4x3/za.svg';

const FLAG_ASSETS: Record<string, string> = {
  ae,
  ar,
  au,
  be,
  br,
  ca,
  ch,
  cl,
  cn,
  co,
  cu,
  de,
  dk,
  eg,
  es,
  fi,
  fr,
  gb,
  gr,
  id,
  ie,
  in: inFlag,
  it,
  jp,
  ke,
  kh,
  kr,
  kz,
  lk,
  ma,
  mn,
  mx,
  my,
  ng,
  nl,
  no,
  nz,
  pe,
  ph,
  pk,
  pl,
  pt,
  sa,
  se,
  sg,
  th,
  tr,
  ua,
  us,
  vn,
  za,
};

export function getFlagAssetUrl(iso2: string): string | undefined {
  return FLAG_ASSETS[iso2.toLowerCase()];
}
