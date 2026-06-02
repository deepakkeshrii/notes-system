<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Note;

class NoteController extends Controller
{
    // GET ALL NOTES
    public function index()
    {
        $notes = Note::latest()->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $notes
        ]);
    }

    // STORE NOTE
    public function store(Request $request)
    {
        $note = Note::create([
            'title' => $request->title,
            'content' => $request->content,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Note created successfully',
            'data' => $note
        ]);
    }

    // SHOW SINGLE NOTE
    public function show($id)
    {
        $note = Note::find($id);

        return response()->json([
            'success' => true,
            'data' => $note
        ]);
    }

    // UPDATE NOTE
    public function update(Request $request, $id)
    {
        $note = Note::find($id);

        $note->update([
            'title' => $request->title,
            'content' => $request->content,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Note updated successfully',
            'data' => $note
        ]);
    }

    // DELETE NOTE
    public function destroy($id)
    {
        $note = Note::find($id);

        $note->delete();

        return response()->json([
            'success' => true,
            'message' => 'Note deleted successfully'
        ]);
    }
}
