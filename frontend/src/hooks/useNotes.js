import { useEffect } from "react";
import api from "@/api/axios";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setNotes, setError } from "@/redux/slices/noteSlice";

const useNotes = () => {
const dispatch = useDispatch()
 const { notes, loading, error } = useSelector((state) => state.note)


  useEffect(() => {
    const fetchNotes = async () => {
      try {
        dispatch(setLoading(true))
        dispatch(setError(null))

        const response = await api.get("/notes");
        dispatch(setNotes(response.data.notes))
       
      } catch (err) {
        dispatch(setError(
          err.response?.data?.message || "Failed to fetch notes"
        ))
      } finally {
        dispatch(setLoading(false))
      }
    };

    fetchNotes();
  }, []);
  
  return {notes, loading, error}
  
};

export default useNotes;