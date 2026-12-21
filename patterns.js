/*
 * Pattern + mode data. This is the only file you need to edit to add material.
 *
 * A FAMILY is a parent scale (here: the major scale) together with
 *   - `size`     : number of notes in the parent scale
 *   - `modes`    : rotations of the parent scale, with their jazz-style degree labels
 *   - `patterns` : fretboard shapes, drawn once, in terms of the PARENT scale
 *
 * Pattern grids: one string per fret row, six characters per row, one per guitar string,
 * LOW string first (left to right, like the sketch). A digit is the parent-scale degree
 * (1-based, so for major: Ionian numbering); "." means no dot.
 * Row 0 is the lowest fret of the pattern; `startFret` is its actual fret number
 * (only used for playing sounds).
 *
 * Modes: `rotation` is the 0-based parent degree that becomes the mode's tonic
 * (Dorian = 1, because it starts on the 2nd degree of the major scale).
 * `degrees` are the labels for the mode's own degrees 1..size.
 *
 * To add e.g. harmonic minor: push a new family with size 7, its modes (rotations
 * 0-6, with labels like "1 2 b3 4 5 b6 7"), and its patterns. For diminished scales
 * use size 8 and digits 1-8.
 */
(function () {
  'use strict';

  // Standard tuning as MIDI note numbers, low E to high E.
  window.TUNING = [40, 45, 50, 55, 59, 64];

  window.FAMILIES = [
    {
      id: 'major',
      name: 'Diatonic (major scale modes)',
      size: 7,
      modes: [
        { id: 'ionian',     name: 'Ionian',     rotation: 0, degrees: ['1', '2', '3', '4', '5', '6', '7'] },
        { id: 'dorian',     name: 'Dorian',     rotation: 1, degrees: ['1', '2', '♭3', '4', '5', '6', '♭7'] },
        { id: 'phrygian',   name: 'Phrygian',   rotation: 2, degrees: ['1', '♭2', '♭3', '4', '5', '♭6', '♭7'] },
        { id: 'lydian',     name: 'Lydian',     rotation: 3, degrees: ['1', '2', '3', '♯4', '5', '6', '7'] },
        { id: 'mixolydian', name: 'Mixolydian', rotation: 4, degrees: ['1', '2', '3', '4', '5', '6', '♭7'] },
        { id: 'aeolian',    name: 'Aeolian',    rotation: 5, degrees: ['1', '2', '♭3', '4', '5', '♭6', '♭7'] },
        { id: 'locrian',    name: 'Locrian',    rotation: 6, degrees: ['1', '♭2', '♭3', '4', '♭5', '♭6', '♭7'] },
      ],
      patterns: [
        { id: 1, startFret: 0, rows: ['362573', '4...14', '.736..', '514.25', '......'] },
        { id: 2, startFret: 2, rows: ['.736..', '514.25', '...7..', '625136', '....4.'] },
        { id: 3, startFret: 4, rows: ['...7..', '625136', '....4.', '7362.7', '14..51'] },
        { id: 4, startFret: 7, rows: ['7362.7', '14..51', '..73..', '251462', '......'] },
        { id: 5, startFret: 9, rows: ['..73..', '251462', '......', '362573', '4...14'] },
      ],
    },

    // Harmonic minor, melodic minor and diminished patterns follow your sketches in
    // sketches/ (key of C). Pattern ids match the sketch order, left to right.
    // startFret values run up the neck in sketch order; pitches repeat every 12 frets.
    // An optional `group` on a family puts its modes under one heading in the UI.
    {
      id: 'harmonic-minor',
      name: 'Harmonic minor',
      size: 7,
      modes: [
        { id: 'harmonic-minor',     name: 'Harmonic minor',    rotation: 0, degrees: ['1', '2', '♭3', '4', '5', '♭6', '7'] },
        { id: 'locrian-nat6',       name: 'Locrian ♮6',        rotation: 1, degrees: ['1', '♭2', '♭3', '4', '♭5', '6', '♭7'] },
        { id: 'ionian-sharp5',      name: 'Ionian ♯5',         rotation: 2, degrees: ['1', '2', '3', '4', '♯5', '6', '7'] },
        { id: 'dorian-sharp4',      name: 'Dorian ♯4',         rotation: 3, degrees: ['1', '2', '♭3', '♯4', '5', '6', '♭7'] },
        { id: 'phrygian-dominant',  name: 'Phrygian dominant', rotation: 4, degrees: ['1', '♭2', '3', '4', '5', '♭6', '♭7'] },
        { id: 'lydian-sharp2',      name: 'Lydian ♯2',         rotation: 5, degrees: ['1', '♯2', '3', '♯4', '5', '6', '7'] },
        { id: 'ultralocrian',       name: 'Ultralocrian',      rotation: 6, degrees: ['1', '♭2', '♭3', '♭4', '♭5', '♭6', '♭♭7'] },
      ],
      patterns: [
        { id: 1, startFret: 2, rows: ['.7....', '514.25', '6..736', '.251..', '.36.4.'] },
        { id: 2, startFret: 4, rows: ['6..7.6', '.251..', '.36.4.', '7..2.7', '14.351'] },
        { id: 3, startFret: 7, rows: ['7..2.7', '14.351', '..7.6.', '2514.2', '36...3'] },
        { id: 4, startFret: 9, rows: ['..7...', '2514.2', '36...3', '..257.', '4.3614'] },
        { id: 5, startFret: 12, rows: ['..257.', '4.3614', '.7....', '514.25', '6...36'] },
      ],
    },
    {
      id: 'melodic-minor',
      name: 'Melodic minor',
      size: 7,
      modes: [
        { id: 'melodic-minor',     name: 'Melodic minor',        rotation: 0, degrees: ['1', '2', '♭3', '4', '5', '6', '7'] },
        { id: 'dorian-flat2',      name: 'Dorian ♭2',            rotation: 1, degrees: ['1', '♭2', '♭3', '4', '5', '6', '♭7'] },
        { id: 'lydian-augmented',  name: 'Lydian augmented',     rotation: 2, degrees: ['1', '2', '3', '♯4', '♯5', '6', '7'] },
        { id: 'lydian-dominant',   name: 'Lydian dominant',      rotation: 3, degrees: ['1', '2', '3', '♯4', '5', '6', '♭7'] },
        { id: 'mixolydian-flat6',  name: 'Mixolydian ♭6',        rotation: 4, degrees: ['1', '2', '3', '4', '5', '♭6', '♭7'] },
        { id: 'locrian-nat2',      name: 'Locrian ♮2',           rotation: 5, degrees: ['1', '2', '♭3', '4', '♭5', '♭6', '♭7'] },
        { id: 'altered',           name: 'Altered',              rotation: 6, degrees: ['1', '♭2', '♭3', '♭4', '♭5', '♭6', '♭7'] },
      ],
      patterns: [
        { id: 1, startFret: 9, rows: ['..7...', '251462', '3....3', '.6257.', '4.3.14'] },
        { id: 2, startFret: 12, rows: ['.6257.', '4.3.14', '.7.6..', '514.25', '....3.'] },
        { id: 3, startFret: 14, rows: ['.7.6..', '514.25', '...73.', '6251.6', '.3..4.'] },
        { id: 4, startFret: 16, rows: ['...7..', '6251.6', '.3..4.', '7.62.7', '14.351'] },
        { id: 5, startFret: 19, rows: ['7.62.7', '14.351', '..7...', '251462', '3....3'] },
      ],
    },
    {
      // Harmonic major (C D E F G Ab B): every scale note inside the same five fret windows
      // as the major scale, digits 1-7 in scale order, tonic on the C.
      id: 'harmonic-major',
      name: 'Harmonic major',
      size: 7,
      modes: [
        { id: 'harmonic-major',   name: 'Harmonic major',    rotation: 0, degrees: ['1', '2', '3', '4', '5', '♭6', '7'] },
        { id: 'dorian-flat5',     name: 'Dorian ♭5',         rotation: 1, degrees: ['1', '2', '♭3', '4', '♭5', '6', '♭7'] },
        { id: 'phrygian-flat4',   name: 'Phrygian ♭4',       rotation: 2, degrees: ['1', '♭2', '♭3', '♭4', '5', '♭6', '♭7'] },
        { id: 'lydian-flat3',     name: 'Lydian ♭3',         rotation: 3, degrees: ['1', '2', '♭3', '♯4', '5', '6', '7'] },
        { id: 'mixolydian-flat2', name: 'Mixolydian ♭2',     rotation: 4, degrees: ['1', '♭2', '3', '4', '5', '6', '♭7'] },
        { id: 'lydian-aug-sharp2', name: 'Lydian augmented ♯2', rotation: 5, degrees: ['1', '♯2', '3', '♯4', '♯5', '6', '7'] },
        { id: 'locrian-bb7',      name: 'Locrian ♭♭7',       rotation: 6, degrees: ['1', '♭2', '♭3', '4', '♭5', '♭6', '♭♭7'] },
      ],
      patterns: [
        { id: 1, startFret: 0, rows: ['3.2573', '4..614', '.73...', '514.25', '6..7.6'] },
        { id: 2, startFret: 2, rows: ['.73...', '514.25', '6..7.6', '.2513.', '..6.4.'] },
        { id: 3, startFret: 4, rows: ['6..7.6', '.2513.', '..6.4.', '73.2.7', '14..51'] },
        { id: 4, startFret: 7, rows: ['73.2.7', '14..51', '..736.', '2514.2', '.6....'] },
        { id: 5, startFret: 9, rows: ['..736.', '2514.2', '.6....', '3.2573', '4..614'] },
      ],
    },
    {
      // Double harmonic major (C Db E F G Ab B), digits 1-7 in scale order, tonic on the C. Hungarian minor is its 4th mode.
      id: 'double-harmonic',
      name: 'Double harmonic major (Hungarian minor, Oriental…)',
      size: 7,
      modes: [
        { id: 'double-harmonic-major', name: 'Double harmonic major', rotation: 0, degrees: ['1', '♭2', '3', '4', '5', '♭6', '7'] },
        { id: 'lydian-sharp2-sharp6', name: 'Lydian ♯2 ♯6', rotation: 1, degrees: ['1', '♯2', '3', '♯4', '5', '♯6', '7'] },
        { id: 'ultraphrygian', name: 'Ultraphrygian', rotation: 2, degrees: ['1', '♭2', '♭3', '♭4', '5', '♭6', '♭♭7'] },
        { id: 'hungarian-minor', name: 'Hungarian minor (double harmonic minor)', rotation: 3, degrees: ['1', '2', '♭3', '♯4', '5', '♭6', '7'] },
        { id: 'oriental', name: 'Oriental', rotation: 4, degrees: ['1', '♭2', '3', '4', '♭5', '6', '♭7'] },
        { id: 'ionian-sharp2-sharp5', name: 'Ionian ♯2 ♯5', rotation: 5, degrees: ['1', '♯2', '3', '4', '♯5', '6', '7'] },
        { id: 'locrian-bb3-bb7', name: 'Locrian ♭♭3 ♭♭7', rotation: 6, degrees: ['1', '♭2', '♭♭3', '4', '♭5', '♭6', '♭♭7'] },
      ],
      patterns: [
        { id: 1, startFret: 0, rows: ['3..573', '4..614', '.73.2.', '514..5', '62.7.6'] },
        { id: 2, startFret: 2, rows: ['.73.2.', '514..5', '62.7.6', '..513.', '..624.'] },
        { id: 3, startFret: 4, rows: ['62.7.6', '..513.', '..624.', '73...7', '14..51'] },
        { id: 4, startFret: 7, rows: ['73...7', '14..51', '2.7362', '.514..', '.62...'] },
        { id: 5, startFret: 9, rows: ['2.7362', '.514..', '.62...', '3..573', '4..614'] },
      ],
    },
    {
      // Neapolitan major (C Db Eb F G A B), digits 1-7 in scale order, tonic on the C.
      id: 'neapolitan-major',
      name: 'Neapolitan major',
      size: 7,
      modes: [
        { id: 'neapolitan-major', name: 'Neapolitan major', rotation: 0, degrees: ['1', '♭2', '♭3', '4', '5', '6', '7'] },
        { id: 'leading-whole-tone', name: 'Leading whole-tone', rotation: 1, degrees: ['1', '2', '3', '♯4', '♯5', '♯6', '7'] },
        { id: 'lydian-augmented-dominant', name: 'Lydian augmented dominant', rotation: 2, degrees: ['1', '2', '3', '♯4', '♯5', '6', '♭7'] },
        { id: 'lydian-dominant-flat6', name: 'Lydian dominant ♭6', rotation: 3, degrees: ['1', '2', '3', '♯4', '5', '♭6', '♭7'] },
        { id: 'major-locrian', name: 'Major Locrian', rotation: 4, degrees: ['1', '2', '3', '4', '♭5', '♭6', '♭7'] },
        { id: 'locrian-nat2-flat4', name: 'Locrian ♮2 ♭4', rotation: 5, degrees: ['1', '2', '♭3', '♭4', '♭5', '♭6', '♭7'] },
        { id: 'altered-bb3', name: 'Altered ♭♭3', rotation: 6, degrees: ['1', '♭2', '♭♭3', '♭4', '♭5', '♭6', '♭7'] },
      ],
      patterns: [
        { id: 1, startFret: 0, rows: ['.6.57.', '4.3.14', '.7.62.', '514..5', '.2.73.'] },
        { id: 2, startFret: 2, rows: ['.7.62.', '514..5', '.2.73.', '6.51.6', '.3.24.'] },
        { id: 3, startFret: 4, rows: ['.2.73.', '6.51.6', '.3.24.', '7.6..7', '14.351'] },
        { id: 4, startFret: 7, rows: ['7.6..7', '14.351', '2.7..2', '.5146.', '3.2..3'] },
        { id: 5, startFret: 9, rows: ['2.7..2', '.5146.', '3.2..3', '.6.57.', '4.3.14'] },
      ],
    },
    {
      // Neapolitan minor (C Db Eb F G Ab B), digits 1-7 in scale order, tonic on the C.
      id: 'neapolitan-minor',
      name: 'Neapolitan minor',
      size: 7,
      modes: [
        { id: 'neapolitan-minor', name: 'Neapolitan minor', rotation: 0, degrees: ['1', '♭2', '♭3', '4', '5', '♭6', '7'] },
        { id: 'lydian-sharp6', name: 'Lydian ♯6', rotation: 1, degrees: ['1', '2', '3', '♯4', '5', '♯6', '7'] },
        { id: 'mixolydian-sharp5', name: 'Mixolydian ♯5', rotation: 2, degrees: ['1', '2', '3', '4', '♯5', '6', '♭7'] },
        { id: 'aeolian-sharp4', name: 'Aeolian ♯4', rotation: 3, degrees: ['1', '2', '♭3', '♯4', '5', '♭6', '♭7'] },
        { id: 'phrygian-dominant-flat5', name: 'Phrygian dominant ♭5', rotation: 4, degrees: ['1', '♭2', '3', '4', '♭5', '♭6', '♭7'] },
        { id: 'ionian-sharp2', name: 'Ionian ♯2', rotation: 5, degrees: ['1', '♯2', '3', '4', '5', '6', '7'] },
        { id: 'ultralocrian-bb3', name: 'Ultralocrian ♭♭3', rotation: 6, degrees: ['1', '♭2', '♭♭3', '♭4', '♭5', '♭6', '♭♭7'] },
      ],
      patterns: [
        { id: 1, startFret: 0, rows: ['...57.', '4.3614', '.7..2.', '514..5', '62.736'] },
        { id: 2, startFret: 2, rows: ['.7..2.', '514..5', '62.736', '..51..', '.3624.'] },
        { id: 3, startFret: 4, rows: ['62.736', '..51..', '.3624.', '7....7', '14.351'] },
        { id: 4, startFret: 7, rows: ['7....7', '14.351', '2.7.62', '.514..', '362..3'] },
        { id: 5, startFret: 9, rows: ['2.7.62', '.514..', '362..3', '...57.', '4.3614'] },
      ],
    },
    {
      // Drawn from sketches/wh-hw-diminished.png, key of C (C D Eb F Gb Ab A B).
      id: 'whole-half',
      name: 'Whole-half diminished',
      group: 'Diminished',
      size: 8,
      modes: [
        { id: 'whole-half', name: 'Whole-half diminished', rotation: 0, degrees: ['1', '2', '♭3', '4', '♭5', '♭6', '6', '7'] },
      ],
      patterns: [
        { id: 1, startFret: 11, rows: ['36.5.3', '.72.8.', '4.3614', '58.7.5', '.14.2.'] },
        { id: 2, startFret: 14, rows: ['58.7.5', '.14.2.', '6.5836', '72.1.7', '.36.4.'] },
        { id: 3, startFret: 16, rows: ['6.5836', '72.1.7', '.36.4.', '8.7258', '14...1'] },
        { id: 4, startFret: 19, rows: ['8.7258', '14.3.1', '.58.6.', '2.1472', '36...3'] },
        { id: 5, startFret: 21, rows: ['.58...', '2.1472', '36.5.3', '.72.8.', '4.3614'] },
      ],
    },
    {
      // Drawn from sketches/wh-hw-diminished.png, key of C (C Db Eb E F# G A Bb).
      id: 'half-whole',
      name: 'Half-whole diminished',
      group: 'Diminished',
      size: 8,
      modes: [
        { id: 'half-whole', name: 'Half-whole diminished', rotation: 0, degrees: ['1', '♭2', '♯2', '3', '♯4', '5', '6', '♭7'] },
      ],
      patterns: [
        { id: 1, startFret: 11, rows: ['3.2583', '47.6.4', '.83.1.', '5.4725', '61.8.6'] },
        { id: 2, startFret: 14, rows: ['5.4725', '61.8.6', '.25.3.', '7.6147', '83...8'] },
        { id: 3, startFret: 16, rows: ['.25.3.', '7.6147', '83.2.8', '.47.5.', '1.8361'] },
        { id: 4, startFret: 19, rows: ['.47.5.', '1.8361', '25.4.2', '.61.7.', '3.25.3'] },
        { id: 5, startFret: 21, rows: ['25.4.2', '.61.7.', '3.2583', '47.6.4', '.83.1.'] },
      ],
    },

    // Pentatonic and blues use the same five windows (ids, start frets, key of C) as the
    // major scale; the dots are the major-scale dots that belong to the scale, renumbered
    // 1..size in scale order.
    {
      // C D E G A -> digits 1 2 3 4 5. Minor pentatonic is the same notes starting on A.
      id: 'pentatonic',
      name: 'Pentatonic',
      size: 5,
      modes: [
        { id: 'major-pentatonic', name: 'Major pentatonic', rotation: 0, degrees: ['1', '2', '3', '5', '6'] },
        { id: 'suspended-pentatonic', name: 'Suspended pentatonic', rotation: 1, degrees: ['1', '2', '4', '5', '♭7'] },
        { id: 'man-gong', name: 'Man Gong', rotation: 2, degrees: ['1', '♭3', '4', '♭6', '♭7'] },
        { id: 'ritusen', name: 'Ritusen', rotation: 3, degrees: ['1', '2', '4', '5', '6'] },
        { id: 'minor-pentatonic', name: 'Minor pentatonic', rotation: 4, degrees: ['1', '♭3', '4', '5', '♭7'] },
      ],
      patterns: [
        { id: 1, startFret: 0, rows: ['3524.3', '....1.', '..35..', '41..24', '......'] },
        { id: 2, startFret: 2, rows: ['..35..', '41..24', '......', '524135', '......'] },
        { id: 3, startFret: 4, rows: ['......', '524135', '......', '.352..', '1...41'] },
        { id: 4, startFret: 7, rows: ['.352..', '1...41', '...3..', '241.52', '......'] },
        { id: 5, startFret: 9, rows: ['...3..', '241.52', '......', '3524.3', '....1.'] },
      ],
    },
    {
      // C D Eb E G A -> digits 1 2 3 4 5 6 (the pentatonic plus the blue note, a fret below
      // the E). Major blues starts on C, minor blues on A. Patterns 2, 4 and 5 have an extra
      // top row for blue notes below their window. Pattern 1 cannot: those blue notes would
      // be at fret -1, so the two strings with an open E show no blue note.
      id: 'blues',
      name: 'Blues',
      size: 6,
      modes: [
        { id: 'major-blues', name: 'Major blues', rotation: 0, degrees: ['1', '2', '♭3', '3', '5', '6'] },
        { id: 'minor-blues', name: 'Minor blues', rotation: 5, degrees: ['1', '♭3', '4', '♭5', '5', '♭7'] },
      ],
      patterns: [
        { id: 1, startFret: 0, rows: ['4625.4', '..3.1.', '..46..', '51..25', '......'] },
        { id: 2, startFret: 1, rows: ['..3...', '..46..', '51..25', '....3.', '625146', '......'] },
        { id: 3, startFret: 4, rows: ['....3.', '625146', '.3....', '.462..', '1...51'] },
        { id: 4, startFret: 6, rows: ['.3....', '.462..', '1..351', '...4..', '251.62', '......'] },
        { id: 5, startFret: 8, rows: ['...3..', '...4..', '251.62', '3....3', '4625.4', '....1.'] },
      ],
    },
    {
      // C D E F# G# Bb -> digits 1-6. No sketch yet: these are simply every whole-tone note
      // inside the same five fret windows as the major scale (ids and start frets match),
      // so each window shows 15 dots. Symmetric scale: the tonic is the C.
      id: 'whole-tone',
      name: 'Whole-tone',
      size: 6,
      modes: [
        { id: 'whole-tone', name: 'Whole-tone', rotation: 0, degrees: ['1', '2', '3', '♯4', '♯5', '♭7'] },
      ],
      patterns: [
        { id: 1, startFret: 0, rows: ['3.2..3', '.6.51.', '4.3..4', '.1.62.', '5.4..5'] },
        { id: 2, startFret: 2, rows: ['4.3..4', '.1.62.', '5.4..5', '.2.13.', '6.5..6'] },
        { id: 3, startFret: 4, rows: ['5.4..5', '.2.13.', '6.5..6', '.3.24.', '1.6..1'] },
        { id: 4, startFret: 7, rows: ['.3.24.', '1.6..1', '.4.35.', '2.1..2', '.5.46.'] },
        { id: 5, startFret: 9, rows: ['.4.35.', '2.1..2', '.5.46.', '3.2..3', '.6.51.'] },
      ],
    },
    {
      // C D# E G G# B -> digits 1-6. Like the whole-tone scale, no sketch yet: every note of
      // the scale inside the same five fret windows as the major scale. The scale repeats
      // every major third. Two forms: tonic on the C (1 #2 3 5 #5 7) or on the D# (digit 2:
      // 1 b2 3 4 #5 6). The tonic of each form is a dot that exists in every window.
      id: 'augmented',
      name: 'Augmented',
      size: 6,
      modes: [
        { id: 'augmented', name: 'Augmented', rotation: 0, degrees: ['1', '♯2', '3', '5', '♯5', '7'] },
        { id: 'augmented-2', name: 'Augmented, second form', rotation: 1, degrees: ['1', '♭2', '3', '4', '♯5', '6'] },
      ],
      patterns: [
        { id: 1, startFret: 0, rows: ['3..463', '..251.', '.63...', '41...4', '5..625'] },
        { id: 2, startFret: 2, rows: ['.63...', '41...4', '5..625', '..413.', '.25...'] },
        { id: 3, startFret: 4, rows: ['5..625', '..413.', '.25...', '63...6', '1..241'] },
        { id: 4, startFret: 7, rows: ['63...6', '1..241', '..635.', '.41...', '25...2'] },
        { id: 5, startFret: 9, rows: ['..635.', '.41...', '25...2', '3..463', '..251.'] },
      ],
    },
    {
      // Prometheus scale (C D E F# A Bb), digits 1-6 in scale order, tonic on the C.
      id: 'prometheus',
      name: 'Prometheus',
      size: 6,
      modes: [
        { id: 'prometheus', name: 'Prometheus', rotation: 0, degrees: ['1', '2', '3', '♯4', '6', '♭7'] },
        { id: 'prometheus-2', name: 'Prometheus, mode 2', rotation: 1, degrees: ['1', '2', '3', '5', '♭6', '♭7'] },
        { id: 'prometheus-3', name: 'Prometheus, mode 3', rotation: 2, degrees: ['1', '2', '4', '♭5', '♭6', '♭7'] },
        { id: 'prometheus-4', name: 'Prometheus, mode 4', rotation: 3, degrees: ['1', '♯2', '3', '♯4', '♯5', '♭7'] },
        { id: 'prometheus-5', name: 'Prometheus, mode 5', rotation: 4, degrees: ['1', '♭2', '♭3', '4', '5', '6'] },
        { id: 'prometheus-6', name: 'Prometheus, mode 6', rotation: 5, degrees: ['1', '2', '3', '♯4', '♯5', '7'] },
      ],
      patterns: [
        { id: 1, startFret: 0, rows: ['352..3', '.6..1.', '4.35.4', '.1.62.', '..4...'] },
        { id: 2, startFret: 2, rows: ['4.35.4', '.1.62.', '..4...', '52.135', '6....6'] },
        { id: 3, startFret: 4, rows: ['..4...', '52.135', '6....6', '.3524.', '1.6..1'] },
        { id: 4, startFret: 7, rows: ['.3524.', '1.6..1', '.4.3..', '2.1.52', '...46.'] },
        { id: 5, startFret: 9, rows: ['.4.3..', '2.1.52', '...46.', '352..3', '.6..1.'] },
      ],
    },
    // Bebop scales: no sketches yet, so each pattern is every scale note inside the same five
    // fret windows as the major scale (ids and start frets match). Key of C.
    {
      // Bebop dominant (C D E F G A Bb B): digits 1-8 in scale order, tonic on the C.
      id: 'bebop-dominant',
      name: 'Bebop dominant',
      group: 'Bebop',
      size: 8,
      modes: [
        { id: 'bebop-dominant', name: 'Bebop dominant', rotation: 0, degrees: ['1', '2', '3', '4', '5', '6', '♭7', '7'] },
      ],
      patterns: [
        { id: 1, startFret: 0, rows: ['362583', '47..14', '.836..', '514725', '...8..'] },
        { id: 2, startFret: 2, rows: ['.836..', '514725', '...8..', '625136', '7...47'] },
        { id: 3, startFret: 4, rows: ['...8..', '625136', '7...47', '8362.8', '147.51'] },
        { id: 4, startFret: 7, rows: ['8362.8', '147.51', '..83..', '251462', '....7.'] },
        { id: 5, startFret: 9, rows: ['..83..', '251462', '....7.', '362583', '47..14'] },
      ],
    },
    {
      // Bebop major (C D E F G Ab A B): digits 1-8 in scale order, tonic on the C.
      // Same notes as Barry Harris's major 6th diminished scale.
      id: 'bebop-major',
      name: 'Bebop major (major 6th diminished)',
      group: 'Bebop',
      size: 8,
      modes: [
        { id: 'bebop-major', name: 'Bebop major (major 6th diminished)', rotation: 0, degrees: ['1', '2', '3', '4', '5', '♭6', '6', '7'] },
      ],
      patterns: [
        { id: 1, startFret: 0, rows: ['372583', '4..614', '.837..', '514.25', '6..8.6'] },
        { id: 2, startFret: 2, rows: ['.837..', '514.25', '6..8.6', '725137', '..6.4.'] },
        { id: 3, startFret: 4, rows: ['6..8.6', '725137', '..6.4.', '8372.8', '14..51'] },
        { id: 4, startFret: 7, rows: ['8372.8', '14..51', '..836.', '251472', '.6....'] },
        { id: 5, startFret: 9, rows: ['..836.', '251472', '.6....', '372583', '4..614'] },
      ],
    },
    {
      // Bebop Dorian (C D Eb E F G A Bb): digits 1-8 in scale order, tonic on the C.
      id: 'bebop-dorian',
      name: 'Bebop Dorian',
      group: 'Bebop',
      size: 8,
      modes: [
        { id: 'bebop-dorian', name: 'Bebop Dorian', rotation: 0, degrees: ['1', '2', '♭3', '3', '4', '5', '6', '♭7'] },
      ],
      patterns: [
        { id: 1, startFret: 0, rows: ['4726.4', '583.15', '..47..', '615826', '....3.'] },
        { id: 2, startFret: 2, rows: ['..47..', '615826', '....3.', '726147', '83..58'] },
        { id: 3, startFret: 4, rows: ['....3.', '726147', '83..58', '.472..', '158361'] },
        { id: 4, startFret: 7, rows: ['.472..', '158361', '...4..', '261572', '3...83'] },
        { id: 5, startFret: 9, rows: ['...4..', '261572', '3...83', '4726.4', '583.15'] },
      ],
    },
    {
      // Bebop melodic minor (C D Eb F G Ab A B): digits 1-8 in scale order, tonic on the C.
      // Same notes as Barry Harris's minor 6th diminished scale.
      id: 'bebop-melodic-minor',
      name: 'Bebop melodic minor (minor 6th diminished)',
      group: 'Bebop',
      size: 8,
      modes: [
        { id: 'bebop-melodic-minor', name: 'Bebop melodic minor (minor 6th diminished)', rotation: 0, degrees: ['1', '2', '♭3', '4', '5', '♭6', '6', '7'] },
      ],
      patterns: [
        { id: 1, startFret: 0, rows: ['.7258.', '4.3614', '.8.7..', '514.25', '6..836'] },
        { id: 2, startFret: 2, rows: ['.8.7..', '514.25', '6..836', '7251.7', '.36.4.'] },
        { id: 3, startFret: 4, rows: ['6..836', '7251.7', '.36.4.', '8.72.8', '14.351'] },
        { id: 4, startFret: 7, rows: ['8.72.8', '14.351', '..8.6.', '251472', '36...3'] },
        { id: 5, startFret: 9, rows: ['..8.6.', '251472', '36...3', '.7258.', '4.3614'] },
      ],
    },
    {
      // Bebop harmonic minor (C D Eb F G Ab Bb B): digits 1-8 in scale order, tonic on the C.
      id: 'bebop-harmonic-minor',
      name: 'Bebop harmonic minor',
      group: 'Bebop',
      size: 8,
      modes: [
        { id: 'bebop-harmonic-minor', name: 'Bebop harmonic minor', rotation: 0, degrees: ['1', '2', '♭3', '4', '5', '♭6', '♭7', '7'] },
      ],
      patterns: [
        { id: 1, startFret: 0, rows: ['..258.', '473614', '.8....', '514725', '6..836'] },
        { id: 2, startFret: 2, rows: ['.8....', '514725', '6..836', '.251..', '736.47'] },
        { id: 3, startFret: 4, rows: ['6..836', '.251..', '736.47', '8..2.8', '147351'] },
        { id: 4, startFret: 7, rows: ['8..2.8', '147351', '..8.6.', '2514.2', '36..73'] },
        { id: 5, startFret: 9, rows: ['..8.6.', '2514.2', '36..73', '..258.', '473614'] },
      ],
    },
    {
      // Dominant diminished (C D E F G Ab A Bb): Mixolydian with a passing b6, digits 1-8 in
      // scale order, tonic on the C. Barry Harris's dominant 7th diminished scale.
      id: 'dominant-diminished',
      name: 'Dominant diminished',
      group: 'Bebop',
      size: 8,
      modes: [
        { id: 'dominant-diminished', name: 'Dominant diminished', rotation: 0, degrees: ['1', '2', '3', '4', '5', '♭6', '6', '♭7'] },
      ],
      patterns: [
        { id: 1, startFret: 0, rows: ['3725.3', '48.614', '..37..', '514825', '6....6'] },
        { id: 2, startFret: 2, rows: ['..37..', '514825', '6....6', '725137', '8.6.48'] },
        { id: 3, startFret: 4, rows: ['6....6', '725137', '8.6.48', '.372..', '148.51'] },
        { id: 4, startFret: 7, rows: ['.372..', '148.51', '...36.', '251472', '.6..8.'] },
        { id: 5, startFret: 9, rows: ['...36.', '251472', '.6..8.', '3725.3', '48.614'] },
      ],
    },
  ];
})();
