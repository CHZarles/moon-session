function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0MPC16string10StringView4findN6constrS217 = 0;
var _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS370 = { _0: "黑客松", _1: "黑客松" };
var _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS371 = { _0: "hackathon", _1: "黑客松" };
var _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS372 = { _0: "moonbit", _1: "MoonBit" };
var _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS373 = { _0: "github", _1: "GitHub" };
var _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS374 = { _0: "报名", _1: "报名" };
var _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS375 = { _0: "截止", _1: "有截止" };
var _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS376 = { _0: "优惠", _1: "优惠" };
var _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS377 = { _0: "文档", _1: "文档" };
var _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS378 = { _0: "教程", _1: "教程" };
var _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS379 = { _0: "agent", _1: "Agent" };
var _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS380 = { _0: "mcp", _1: "MCP" };
var _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS381 = { _0: "浏览器", _1: "浏览器" };
var _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS382 = { _0: "linux", _1: "Linux" };
var _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS383 = { _0: "视频", _1: "视频" };
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGsE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGsE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGsE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGsE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGsE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS217;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string6String8find__by(self, pred) {
  const _p = new _M0TPC16string10StringView(self, 0, self.length);
  const _p$2 = _p.str;
  const _p$3 = _p.start;
  const _p$4 = _p.end;
  let _tmp = _p$3;
  let _tmp$2 = 0;
  while (true) {
    const _p$5 = _tmp;
    const _p$6 = _tmp$2;
    if (_p$5 < _p$4) {
      let _p$7;
      let _p$8;
      _L: {
        const _p$9 = _p$2.charCodeAt(_p$5);
        if (_p$9 >= 55296 && _p$9 <= 56319 && (_p$5 + 1 | 0) < _p$4) {
          const _p$10 = _p$2.charCodeAt(_p$5 + 1 | 0);
          if (_p$10 >= 56320 && _p$10 <= 57343) {
            const _tmp$3 = _p$5 + 2 | 0;
            const _p$11 = (((Math.imul(_p$9 - 55296 | 0, 1024) | 0) + _p$10 | 0) - 56320 | 0) + 65536 | 0;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          } else {
            const _tmp$3 = _p$5 + 1 | 0;
            const _p$11 = _p$9;
            _p$7 = _tmp$3;
            _p$8 = _p$11;
            break _L;
          }
        } else {
          const _tmp$3 = _p$5 + 1 | 0;
          const _p$10 = _p$9;
          _p$7 = _tmp$3;
          _p$8 = _p$10;
          break _L;
        }
      }
      if (pred(_p$8)) {
        return _p$6;
      }
      _tmp = _p$7;
      const _p$9 = _p$8;
      _tmp$2 = _p$6 + (_p$9 <= 65535 ? 1 : 2) | 0;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGsE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGsE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGsE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGsE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGsE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGsE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array4pushGsE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGsE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC14char4Char20is__ascii__uppercase(self) {
  return self >= 65 && self <= 90;
}
function _M0MPC16string6String9to__lower(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__uppercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, head.str, head.start, _idx);
    const _bind_end = self.length;
    let _tmp = _idx;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return buf.val;
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array8containsGsE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (v === value) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0FP38CHZarles14moon_2dsession4core7any__of(s, needles) {
  const _bind = needles.len;
  const _bind$2 = needles.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const n = _bind$2[_];
      if (_M0MPC16string6String8contains(s, new _M0TPC16string10StringView(n, 0, n.length))) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FP38CHZarles14moon_2dsession4core5lower(s) {
  return _M0MPC16string6String9to__lower(s);
}
function _M0FP38CHZarles14moon_2dsession4core16classify__intent(title, url, text) {
  const s = _M0FP38CHZarles14moon_2dsession4core5lower(`${title} ${url} ${text}`);
  return _M0FP38CHZarles14moon_2dsession4core7any__of(s, new _M0TPB5ArrayGsE(["报名", "申报", "申请表", "signup", "sign-up", "register", "apply", "form", "飞书表单"], 9)) ? "signup" : _M0FP38CHZarles14moon_2dsession4core7any__of(s, new _M0TPB5ArrayGsE(["截止", "deadline", "活动", "黑客松", "hackathon", "比赛", "contest", "event"], 8)) ? "event" : _M0FP38CHZarles14moon_2dsession4core7any__of(s, new _M0TPB5ArrayGsE(["购物车", "购买", "下单", "价格", "优惠", "checkout", "cart", "buy", "shop", "taobao", "jd.com"], 11)) ? "shopping" : _M0FP38CHZarles14moon_2dsession4core7any__of(s, new _M0TPB5ArrayGsE(["文档", "教程", "指南", "docs", "documentation", "tutorial", "guide", "manual", "api reference"], 9)) ? "reference" : _M0FP38CHZarles14moon_2dsession4core7any__of(s, new _M0TPB5ArrayGsE(["github", "代码", "仓库", "issue", "pull request", "stackoverflow"], 6)) ? "dev" : _M0FP38CHZarles14moon_2dsession4core7any__of(s, new _M0TPB5ArrayGsE(["新闻", "news", "博客", "blog", "文章", "article"], 6)) ? "reading" : _M0FP38CHZarles14moon_2dsession4core7any__of(s, new _M0TPB5ArrayGsE(["视频", "video", "bilibili", "youtube", "直播"], 5)) ? "media" : "other";
}
function _M0FP38CHZarles14moon_2dsession4core13intent__label(intent) {
  switch (intent) {
    case "signup": {
      return "报名/申报";
    }
    case "event": {
      return "活动/比赛";
    }
    case "shopping": {
      return "待买";
    }
    case "reference": {
      return "资料";
    }
    case "dev": {
      return "开发";
    }
    case "reading": {
      return "待读";
    }
    case "media": {
      return "影音";
    }
    default: {
      return "其他";
    }
  }
}
function _M0FP38CHZarles14moon_2dsession4core4pad2(n) {
  return n < 10 ? `0${_M0MPC13int3Int18to__string_2einner(n, 10)}` : _M0MPC13int3Int18to__string_2einner(n, 10);
}
function _M0FP38CHZarles14moon_2dsession4core4pad4(n) {
  return _M0MPC13int3Int18to__string_2einner(n, 10);
}
function _M0FP38CHZarles14moon_2dsession4core17extract__deadline(text, fallback_year) {
  const nums = new _M0TPB5ArrayGiE([], 0);
  let cur = -1;
  const _bind = text.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = text.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = text.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char >= 48 && _decoded_char <= 57) {
        const d = _decoded_char - 48 | 0;
        if (cur < 0) {
          cur = d;
        } else {
          cur = (Math.imul(cur, 10) | 0) + d | 0;
        }
      } else {
        if (cur >= 0) {
          _M0MPC15array5Array4pushGiE(nums, cur);
          cur = -1;
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  if (cur >= 0) {
    _M0MPC15array5Array4pushGiE(nums, cur);
  }
  let i = 0;
  while (true) {
    if ((i + 2 | 0) < nums.len) {
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= nums.len) {
        $panic();
      }
      const y = nums.buf[_bind$2];
      const _bind$3 = i + 1 | 0;
      if (_bind$3 < 0 || _bind$3 >= nums.len) {
        $panic();
      }
      const m = nums.buf[_bind$3];
      const _bind$4 = i + 2 | 0;
      if (_bind$4 < 0 || _bind$4 >= nums.len) {
        $panic();
      }
      const d = nums.buf[_bind$4];
      if (y >= 2020 && (y <= 2100 && (m >= 1 && (m <= 12 && (d >= 1 && d <= 31))))) {
        return `${_M0FP38CHZarles14moon_2dsession4core4pad4(y)}-${_M0FP38CHZarles14moon_2dsession4core4pad2(m)}-${_M0FP38CHZarles14moon_2dsession4core4pad2(d)}`;
      }
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0FP38CHZarles14moon_2dsession4core7any__of(text, new _M0TPB5ArrayGsE(["截止", "deadline", "Deadline", "月", "报名", "活动"], 6))) {
    let j = 0;
    while (true) {
      if ((j + 1 | 0) < nums.len) {
        const _bind$2 = j;
        if (_bind$2 < 0 || _bind$2 >= nums.len) {
          $panic();
        }
        const m = nums.buf[_bind$2];
        const _bind$3 = j + 1 | 0;
        if (_bind$3 < 0 || _bind$3 >= nums.len) {
          $panic();
        }
        const d = nums.buf[_bind$3];
        let _tmp$2;
        if (m >= 1) {
          let _tmp$3;
          if (m <= 12) {
            let _tmp$4;
            if (d >= 1) {
              let _tmp$5;
              if (d <= 31) {
                const _bind$4 = j;
                if (_bind$4 < 0 || _bind$4 >= nums.len) {
                  $panic();
                }
                _tmp$5 = nums.buf[_bind$4] < 100;
              } else {
                _tmp$5 = false;
              }
              _tmp$4 = _tmp$5;
            } else {
              _tmp$4 = false;
            }
            _tmp$3 = _tmp$4;
          } else {
            _tmp$3 = false;
          }
          _tmp$2 = _tmp$3;
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          return `${_M0FP38CHZarles14moon_2dsession4core4pad4(fallback_year)}-${_M0FP38CHZarles14moon_2dsession4core4pad2(m)}-${_M0FP38CHZarles14moon_2dsession4core4pad2(d)}`;
        }
        j = j + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return "";
}
function _M0FP38CHZarles14moon_2dsession4core9summarize(title, text) {
  let out = "";
  const _bind = text.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = text.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = text.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      if (_decoded_char === 12290 || (_decoded_char === 46 || _decoded_char === 10)) {
        if (out.length >= 12) {
          break;
        }
      }
      if (_decoded_char !== 10 && (_decoded_char !== 13 && _decoded_char !== 9)) {
        out = `${out}${_M0IPC14char4CharPB4Show10to__string(_decoded_char)}`;
      }
      if (out.length >= 90) {
        break;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return out.length < 8 ? (title.length > 0 ? title : "暂无摘要") : out;
}
function _M0FP38CHZarles14moon_2dsession4core9tags__for(title, url, text) {
  const s = _M0FP38CHZarles14moon_2dsession4core5lower(`${title} ${url} ${text}`);
  const tags = new _M0TPB5ArrayGsE([], 0);
  let pairs_buf = [_M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS370, _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS371, _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS372, _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS373, _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS374, _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS375, _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS376, _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS377, _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS378, _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS379, _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS380, _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS381, _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS382, _M0FP38CHZarles14moon_2dsession4core9tags__forN5tupleS383];
  let pairs_len = 14;
  const _bind = pairs_len;
  const _bind$2 = pairs_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const p = _bind$2[_];
      let _tmp$2;
      const _bind$3 = p._0;
      if (_M0MPC16string6String8contains(s, new _M0TPC16string10StringView(_bind$3, 0, _bind$3.length))) {
        _tmp$2 = !_M0MPC15array5Array8containsGsE(tags, p._1);
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        _M0MPC15array5Array4pushGsE(tags, p._1);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let out = "";
  const _bind$3 = tags.len;
  const _bind$4 = tags.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$3) {
      const t = _bind$4[i];
      if (i > 0) {
        out = `${out},`;
      }
      out = `${out}${t}`;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP38CHZarles14moon_2dsession4core14close__verdict(intent, deadline_days, age_hours, duplicate, collected, form_unsubmitted, pinned) {
  if (pinned) {
    return "keep|已固定标签，不自动关闭";
  }
  if (form_unsubmitted) {
    return "keep|表单未提交，关掉会丢填写进度";
  }
  if (deadline_days >= 0 && deadline_days <= 7) {
    return `keep|截止日期临近（${_M0MPC13int3Int18to__string_2einner(deadline_days, 10)} 天内），待处理`;
  }
  if (duplicate) {
    return "close|与另一个标签重复打开";
  }
  if (deadline_days < 0 && deadline_days > -999) {
    return "close|活动/截止日期已过期";
  }
  if (collected && age_hours >= 24) {
    return "close|已收集进收集箱，摘要已保存";
  }
  if (age_hours >= 72 && deadline_days === -999) {
    return "close|超过 3 天未访问且无截止日期";
  }
  if (intent === "media" && age_hours >= 24) {
    return "close|影音页久未观看";
  }
  if (collected) {
    return "confirm|已收集，但最近还打开过";
  }
  return "keep|可能还在用，先保留";
}
function _M0FP38CHZarles14moon_2dsession4core14session__state(verdict, archived, done) {
  return archived ? "archived" : done ? "done" : verdict === "close" ? "closable" : verdict === "confirm" ? "pending" : "active";
}
function _M0FP38CHZarles14moon_2dsession4core13score__search(query, title, summary, tags, intent) {
  const q = _M0FP38CHZarles14moon_2dsession4core5lower(query);
  if (q.length === 0) {
    return 1;
  }
  let score = 0;
  if (_M0MPC16string6String8contains(_M0FP38CHZarles14moon_2dsession4core5lower(title), new _M0TPC16string10StringView(q, 0, q.length))) {
    score = score + 50 | 0;
  }
  if (_M0MPC16string6String8contains(_M0FP38CHZarles14moon_2dsession4core5lower(tags), new _M0TPC16string10StringView(q, 0, q.length))) {
    score = score + 30 | 0;
  }
  if (_M0MPC16string6String8contains(_M0FP38CHZarles14moon_2dsession4core5lower(summary), new _M0TPC16string10StringView(q, 0, q.length))) {
    score = score + 20 | 0;
  }
  if (_M0MPC16string6String8contains(_M0FP38CHZarles14moon_2dsession4core13intent__label(intent), new _M0TPC16string10StringView(query, 0, query.length))) {
    score = score + 25 | 0;
  }
  if (score === 0) {
    const hay = `${title}${summary}${tags}`;
    const _bind = query.length;
    let _tmp = 0;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = query.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
            const _bind$3 = query.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              const _tmp$2 = _string_index + 2 | 0;
              const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            } else {
              const _tmp$2 = _string_index + 1 | 0;
              const _p = _bind$2;
              _decoded_next_string_index = _tmp$2;
              _decoded_char = _p;
              break _L;
            }
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        }
        let _tmp$2;
        if (_decoded_char !== 32) {
          const _bind$2 = _M0IPC14char4CharPB4Show10to__string(_decoded_char);
          _tmp$2 = _M0MPC16string6String8contains(hay, new _M0TPC16string10StringView(_bind$2, 0, _bind$2.length));
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          score = score + 2 | 0;
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    if (score < 6) {
      score = 0;
    }
  }
  return score;
}
function _M0FP38CHZarles14moon_2dsession4core13safety__check(field_type, field_name) {
  const s = _M0FP38CHZarles14moon_2dsession4core5lower(`${field_type} ${field_name}`);
  return _M0FP38CHZarles14moon_2dsession4core7any__of(s, new _M0TPB5ArrayGsE(["password", "密码", "otp", "验证码", "captcha", "card", "银行卡", "cvv", "身份证", "idcard", "id-card"], 11)) ? "block" : _M0FP38CHZarles14moon_2dsession4core7any__of(s, new _M0TPB5ArrayGsE(["submit", "提交", "pay", "付款", "delete", "删除"], 6)) ? "confirm" : "allow";
}
function _M0FP38CHZarles14moon_2dsession4core12plan__action(command) {
  return _M0FP38CHZarles14moon_2dsession4core7any__of(command, new _M0TPB5ArrayGsE(["清理", "关掉", "关闭", "clean"], 4)) ? "perceive:扫描所有 session>plan:按可关闭规则分类>confirm:重要标签先确认>act:关闭可关闭标签并存摘要>observe:汇报关闭结果" : _M0FP38CHZarles14moon_2dsession4core7any__of(command, new _M0TPB5ArrayGsE(["收集", "收藏", "collect", "保存"], 4)) ? "perceive:读取当前页面 DOM>plan:生成摘要/标签/意图/截止>act:写入收集箱>observe:确认已保存" : _M0FP38CHZarles14moon_2dsession4core7any__of(command, new _M0TPB5ArrayGsE(["找", "搜", "search", "在哪"], 4)) ? "perceive:读取收集箱与 session>plan:按相关度排序>act:返回最匹配的 session>observe:等待你选择恢复" : _M0FP38CHZarles14moon_2dsession4core7any__of(command, new _M0TPB5ArrayGsE(["填", "表单", "form"], 3)) ? "perceive:读取表单字段>plan:逐字段过安全检查>confirm:提交前请你批准>act:填写非敏感字段>observe:停在提交前" : "perceive:读取全部 session>plan:逐个说明为什么开着>observe:给出保留/关闭建议";
}
function _M0FP38CHZarles14moon_2dsession4core13answer__about(question, title, summary, intent, deadline, verdict_reason) {
  let out = `「${title}」是${_M0FP38CHZarles14moon_2dsession4core13intent__label(intent)}类页面。${summary}`;
  if (deadline.length > 0) {
    out = `${out} 截止日期：${deadline}。`;
  }
  if (_M0FP38CHZarles14moon_2dsession4core7any__of(question, new _M0TPB5ArrayGsE(["关", "删", "清理"], 3))) {
    out = `${out} 关于能不能关：${verdict_reason}。`;
  }
  return out;
}
function _M0FP38CHZarles14moon_2dsession4core12json__escape(s) {
  let out = "";
  const _bind = s.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = s.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = s.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      switch (_decoded_char) {
        case 34: {
          out = `${out}\\\"`;
          break;
        }
        case 92: {
          out = `${out}\\\\`;
          break;
        }
        case 10: {
          out = `${out}\\n`;
          break;
        }
        case 13: {
          out = `${out}\\r`;
          break;
        }
        case 9: {
          out = `${out}\\t`;
          break;
        }
        default: {
          out = `${out}${_M0IPC14char4CharPB4Show10to__string(_decoded_char)}`;
        }
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP38CHZarles14moon_2dsession4core15markdown__block(title, url, summary, intent, deadline, tags) {
  let out = `## ${title}\n\n- 链接：${url}\n- 类型：${_M0FP38CHZarles14moon_2dsession4core13intent__label(intent)}\n`;
  if (deadline.length > 0) {
    out = `${out}- 截止：${deadline}\n`;
  }
  if (tags.length > 0) {
    out = `${out}- 标签：${tags}\n`;
  }
  return `${out}\n${summary}\n`;
}
function _M0FP38CHZarles14moon_2dsession4core15mcp__tool__list() {
  return "{\"tools\":[{\"name\":\"list_sessions\",\"description\":\"列出浏览器里全部 agent session（标签页）及其状态/意图/截止\",\"inputSchema\":{\"type\":\"object\",\"properties\":{}}},{\"name\":\"read_session\",\"description\":\"读取一个 session 的摘要、意图、截止与关闭建议\",\"inputSchema\":{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}},{\"name\":\"close_session\",\"description\":\"关闭一个可关闭的 session（重要标签会被拒绝）\",\"inputSchema\":{\"type\":\"object\",\"properties\":{\"id\":{\"type\":\"string\"}},\"required\":[\"id\"]}},{\"name\":\"collect_page\",\"description\":\"把一个页面收集进收集箱并生成摘要/标签/意图\",\"inputSchema\":{\"type\":\"object\",\"properties\":{\"title\":{\"type\":\"string\"},\"url\":{\"type\":\"string\"},\"text\":{\"type\":\"string\"}},\"required\":[\"title\",\"url\"]}},{\"name\":\"search_sessions\",\"description\":\"用自然语言搜索 session 与收集箱\",\"inputSchema\":{\"type\":\"object\",\"properties\":{\"query\":{\"type\":\"string\"}},\"required\":[\"query\"]}}]}";
}
function _M0FP38CHZarles14moon_2dsession4core10mcp__route(tool) {
  switch (tool) {
    case "list_sessions": {
      return "list";
    }
    case "read_session": {
      return "read";
    }
    case "close_session": {
      return "close";
    }
    case "collect_page": {
      return "collect";
    }
    case "search_sessions": {
      return "search";
    }
    default: {
      return "";
    }
  }
}
function _M0FP38CHZarles14moon_2dsession4core11mcp__result(payload, is_error) {
  return `{\"content\":[{\"type\":\"text\",\"text\":\"${_M0FP38CHZarles14moon_2dsession4core12json__escape(payload)}\"}],\"isError\":${is_error ? "true" : "false"}}`;
}
function _M0FP38CHZarles14moon_2dsession4core15deadline__label(deadline_days) {
  return deadline_days === -999 ? "无截止" : deadline_days < 0 ? `已过期 ${_M0MPC13int3Int18to__string_2einner(-deadline_days | 0, 10)} 天` : deadline_days === 0 ? "今天截止" : deadline_days <= 3 ? `还剩 ${_M0MPC13int3Int18to__string_2einner(deadline_days, 10)} 天 · 紧急` : deadline_days <= 7 ? `还剩 ${_M0MPC13int3Int18to__string_2einner(deadline_days, 10)} 天 · 临近` : `还剩 ${_M0MPC13int3Int18to__string_2einner(deadline_days, 10)} 天`;
}
export { _M0FP38CHZarles14moon_2dsession4core16classify__intent as classify_intent, _M0FP38CHZarles14moon_2dsession4core13intent__label as intent_label, _M0FP38CHZarles14moon_2dsession4core17extract__deadline as extract_deadline, _M0FP38CHZarles14moon_2dsession4core9summarize as summarize, _M0FP38CHZarles14moon_2dsession4core9tags__for as tags_for, _M0FP38CHZarles14moon_2dsession4core14close__verdict as close_verdict, _M0FP38CHZarles14moon_2dsession4core14session__state as session_state, _M0FP38CHZarles14moon_2dsession4core13score__search as score_search, _M0FP38CHZarles14moon_2dsession4core13safety__check as safety_check, _M0FP38CHZarles14moon_2dsession4core12plan__action as plan_action, _M0FP38CHZarles14moon_2dsession4core13answer__about as answer_about, _M0FP38CHZarles14moon_2dsession4core12json__escape as json_escape, _M0FP38CHZarles14moon_2dsession4core15markdown__block as markdown_block, _M0FP38CHZarles14moon_2dsession4core15mcp__tool__list as mcp_tool_list, _M0FP38CHZarles14moon_2dsession4core10mcp__route as mcp_route, _M0FP38CHZarles14moon_2dsession4core11mcp__result as mcp_result, _M0FP38CHZarles14moon_2dsession4core15deadline__label as deadline_label }
